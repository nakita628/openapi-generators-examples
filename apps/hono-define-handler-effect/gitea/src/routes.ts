import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const APIErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message contains the error description' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL contains the documentation URL for this error',
    }),
  ),
}).annotate({ description: 'APIError is an api error with a message' })

export type APIError = Schema.Schema.Type<typeof APIErrorSchema>

export const AccessLevelNameSchema = Schema.Literals(['none', 'read', 'write', 'admin', 'owner'])

export type AccessLevelName = Schema.Schema.Type<typeof AccessLevelNameSchema>

export const AccessTokenSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the token was created' }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the access token' }),
  ),
  last_used_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the token was last used' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the access token' })),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The scopes granted to this access token',
    }),
  ),
  sha1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA1 hash of the access token' }),
  ),
  token_last_eight: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last eight characters of the token' }),
  ),
})

export type AccessToken = Schema.Schema.Type<typeof AccessTokenSchema>

export const UserTypeStringSchema = Schema.Literals(['User', 'Organization', 'Bot'])

export type UserTypeString = Schema.Schema.Type<typeof UserTypeStringSchema>

export const VisibilityStringSchema = Schema.Literals(['public', 'limited', 'private'])

export type VisibilityString = Schema.Schema.Type<typeof VisibilityStringSchema>

export const UserSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is user active' })),
  avatar_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "URL to the user's avatar",
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "the user's description" }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  followers_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'user counts' }),
  ),
  following_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  full_name: Schema.optionalKey(Schema.String.annotate({ description: "the user's full name" })),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "URL to the user's gitea page",
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "the user's id" }),
  ),
  is_admin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the user an administrator' }),
  ),
  language: Schema.optionalKey(Schema.String.annotate({ description: 'User locale' })),
  last_login: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  location: Schema.optionalKey(Schema.String.annotate({ description: "the user's location" })),
  login: Schema.optionalKey(
    Schema.String.annotate({ description: 'login of the user, same as `username`' }),
  ),
  login_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'identifier of the user, provided by the external authenticator (if configured)',
    }),
  ),
  prohibit_login: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is user login prohibited' }),
  ),
  restricted: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is user restricted' })),
  source_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "The ID of the user's Authentication Source" }),
  ),
  starred_repos_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  type: Schema.optionalKey(UserTypeStringSchema.annotate({ description: 'the user type' })),
  visibility: Schema.optionalKey(
    VisibilityStringSchema.annotate({
      description: 'User visibility level option: public, limited, private',
    }),
  ),
  website: Schema.optionalKey(Schema.String.annotate({ description: "the user's website" })),
}).annotate({ description: 'User represents a user' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const ExternalTrackerSchema = Schema.Struct({
  external_tracker_format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'External Issue Tracker URL Format. Use the placeholders {user}, {repo} and {index} for the username, repository name and issue index.',
    }),
  ),
  external_tracker_regexp_pattern: Schema.optionalKey(
    Schema.String.annotate({ description: 'External Issue Tracker issue regular expression' }),
  ),
  external_tracker_style: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'External Issue Tracker Number Format, either `numeric`, `alphanumeric`, or `regexp`',
    }),
  ),
  external_tracker_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of external issue tracker.',
    }),
  ),
}).annotate({ description: 'ExternalTracker represents settings for external tracker' })

export type ExternalTracker = Schema.Schema.Type<typeof ExternalTrackerSchema>

export const ExternalWikiSchema = Schema.Struct({
  external_wiki_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of external wiki.',
    }),
  ),
}).annotate({ description: 'ExternalWiki represents setting for external wiki' })

export type ExternalWiki = Schema.Schema.Type<typeof ExternalWikiSchema>

export const InternalTrackerSchema = Schema.Struct({
  allow_only_contributors_to_track_time: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Let only contributors track time (Built-in issue tracker)',
    }),
  ),
  creation_restriction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'who is allowed to create issues: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
    }),
  ),
  enable_issue_dependencies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable dependencies for issues and pull requests (Built-in issue tracker)',
    }),
  ),
  enable_time_tracker: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable time tracking (Built-in issue tracker)' }),
  ),
}).annotate({ description: 'InternalTracker represents settings for internal tracker' })

export type InternalTracker = Schema.Schema.Type<typeof InternalTrackerSchema>

export const ObjectFormatNameSchema = Schema.Literals(['sha1', 'sha256'])

export type ObjectFormatName = Schema.Schema.Type<typeof ObjectFormatNameSchema>

export const PermissionSchema = Schema.Struct({
  admin: Schema.optionalKey(Schema.Boolean),
  pull: Schema.optionalKey(Schema.Boolean),
  push: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Permission represents a set of permissions' })

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const OrganizationSchema = Schema.Struct({
  avatar_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "The URL of the organization's avatar",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the organization' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the organization' }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full display name of the organization' }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the organization' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location of the organization' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the organization' })),
  repo_admin_change_team_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether repository administrators can change team access',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'username of the organization\ndeprecated',
      jsonSchemaDeprecated: true,
    }),
  ),
  visibility: Schema.optionalKey(
    VisibilityStringSchema.annotate({
      description: 'The visibility level of the organization (public, limited, private)',
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: 'The website URL of the organization' }),
  ),
}).annotate({ description: 'Organization represents an organization' })

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const TeamVisibilitySchema = Schema.Literals(['public', 'limited', 'private'])

export type TeamVisibility = Schema.Schema.Type<typeof TeamVisibilitySchema>

export const TeamSchema = Schema.Struct({
  can_create_org_repo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the team can create repositories in the organization',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the team' }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the team' }),
  ),
  includes_all_repositories: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the team has access to all repositories in the organization',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the team' })),
  organization: Schema.optionalKey(OrganizationSchema),
  permission: Schema.optionalKey(AccessLevelNameSchema),
  units: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
      jsonSchemaExamples: [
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
      jsonSchemaDeprecated: true,
    }),
  ),
  units_map: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      jsonSchemaExamples: [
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
  visibility: Schema.optionalKey(
    TeamVisibilitySchema.annotate({
      description:
        'Team visibility within the organization. "private" teams are only\nlistable by members and org owners; "limited" teams are listable by\nany organization member; "public" teams are listable by any signed-in\nuser.',
    }),
  ),
}).annotate({ description: 'Team represents a team in an organization' })

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const RepoTransferSchema = Schema.Struct({
  doer: Schema.optionalKey(UserSchema),
  recipient: Schema.optionalKey(UserSchema),
  teams: Schema.optionalKey(Schema.Array(TeamSchema)),
}).annotate({ description: 'RepoTransfer represents a pending repo transfer' })

export type RepoTransfer = Schema.Schema.Type<typeof RepoTransferSchema>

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
  external_tracker?: Schema.Schema.Type<typeof ExternalTrackerSchema>
  external_wiki?: Schema.Schema.Type<typeof ExternalWikiSchema>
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
  internal_tracker?: Schema.Schema.Type<typeof InternalTrackerSchema>
  issues_creation_restriction?: string
  language?: string
  languages_url?: string
  licenses?: readonly string[]
  link?: string
  mirror?: boolean
  mirror_interval?: string
  mirror_last_sync_at?: string
  mirror_updated?: string
  name?: string
  object_format_name?: Schema.Schema.Type<typeof ObjectFormatNameSchema>
  open_issues_count?: number
  open_pr_counter?: number
  original_url?: string
  owner?: Schema.Schema.Type<typeof UserSchema>
  parent?: RepositoryType
  permissions?: Schema.Schema.Type<typeof PermissionSchema>
  private?: boolean
  projects_mode?: string
  pull_requests_creation_restriction?: string
  release_counter?: number
  repo_transfer?: Schema.Schema.Type<typeof RepoTransferSchema>
  size?: number
  squash_merge_commit_message?: string
  ssh_url?: string
  stars_count?: number
  template?: boolean
  topics?: readonly string[]
  updated_at?: string
  url?: string
  watchers_count?: number
  website?: string
}

export const RepositorySchema: Schema.Codec<RepositoryType, unknown> = Schema.Struct({
  allow_fast_forward_only_merge: Schema.optionalKey(Schema.Boolean),
  allow_manual_merge: Schema.optionalKey(Schema.Boolean),
  allow_merge_commits: Schema.optionalKey(Schema.Boolean),
  allow_merge_update: Schema.optionalKey(Schema.Boolean),
  allow_rebase: Schema.optionalKey(Schema.Boolean),
  allow_rebase_explicit: Schema.optionalKey(Schema.Boolean),
  allow_rebase_update: Schema.optionalKey(Schema.Boolean),
  allow_squash_merge: Schema.optionalKey(Schema.Boolean),
  archived: Schema.optionalKey(Schema.Boolean),
  archived_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  autodetect_manual_merge: Schema.optionalKey(Schema.Boolean),
  avatar_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  branch_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  clone_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  default_allow_maintainer_edit: Schema.optionalKey(Schema.Boolean),
  default_branch: Schema.optionalKey(Schema.String),
  default_delete_branch_after_merge: Schema.optionalKey(Schema.Boolean),
  default_merge_style: Schema.optionalKey(Schema.String),
  default_target_branch: Schema.optionalKey(Schema.String),
  default_update_style: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  empty: Schema.optionalKey(Schema.Boolean),
  external_tracker: Schema.optionalKey(ExternalTrackerSchema),
  external_wiki: Schema.optionalKey(ExternalWikiSchema),
  fork: Schema.optionalKey(Schema.Boolean),
  forks_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  full_name: Schema.optionalKey(Schema.String),
  has_actions: Schema.optionalKey(Schema.Boolean),
  has_code: Schema.optionalKey(Schema.Boolean),
  has_issues: Schema.optionalKey(Schema.Boolean),
  has_packages: Schema.optionalKey(Schema.Boolean),
  has_projects: Schema.optionalKey(Schema.Boolean),
  has_pull_requests: Schema.optionalKey(Schema.Boolean),
  has_releases: Schema.optionalKey(Schema.Boolean),
  has_wiki: Schema.optionalKey(Schema.Boolean),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  ignore_whitespace_conflicts: Schema.optionalKey(Schema.Boolean),
  internal: Schema.optionalKey(Schema.Boolean),
  internal_tracker: Schema.optionalKey(InternalTrackerSchema),
  issues_creation_restriction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'who is allowed to create issues: "reader", "member" or "writer"',
    }),
  ),
  language: Schema.optionalKey(Schema.String),
  languages_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  licenses: Schema.optionalKey(Schema.Array(Schema.String)),
  link: Schema.optionalKey(Schema.String),
  mirror: Schema.optionalKey(Schema.Boolean),
  mirror_interval: Schema.optionalKey(Schema.String),
  mirror_last_sync_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  mirror_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.optionalKey(Schema.String),
  object_format_name: Schema.optionalKey(
    ObjectFormatNameSchema.annotate({
      description: 'ObjectFormatName of the underlying git repository',
    }),
  ),
  open_issues_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  open_pr_counter: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  original_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  owner: Schema.optionalKey(UserSchema),
  parent: Schema.optionalKey(Schema.suspend(() => RepositorySchema)),
  permissions: Schema.optionalKey(PermissionSchema),
  private: Schema.optionalKey(Schema.Boolean),
  projects_mode: Schema.optionalKey(Schema.String),
  pull_requests_creation_restriction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'who is allowed to create pull requests: "reader", "member" or "writer"',
    }),
  ),
  release_counter: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  repo_transfer: Schema.optionalKey(RepoTransferSchema),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  squash_merge_commit_message: Schema.optionalKey(Schema.String),
  ssh_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  stars_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  template: Schema.optionalKey(Schema.Boolean),
  topics: Schema.optionalKey(Schema.Array(Schema.String)),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  watchers_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  website: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Repository represents a repository' })

export type Repository = Schema.Schema.Type<typeof RepositorySchema>

export const PullRequestMinimalHeadRepoSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type PullRequestMinimalHeadRepo = Schema.Schema.Type<typeof PullRequestMinimalHeadRepoSchema>

export const PullRequestMinimalHeadSchema = Schema.Struct({
  ref: Schema.optionalKey(Schema.String),
  repo: Schema.optionalKey(PullRequestMinimalHeadRepoSchema),
  sha: Schema.optionalKey(Schema.String),
})

export type PullRequestMinimalHead = Schema.Schema.Type<typeof PullRequestMinimalHeadSchema>

export const PullRequestMinimalSchema = Schema.Struct({
  base: Schema.optionalKey(PullRequestMinimalHeadSchema),
  head: Schema.optionalKey(PullRequestMinimalHeadSchema),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  number: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({
  description:
    'PullRequestMinimal is the minimal information about a pull request, as\nreturned in the `pull_requests` field of a workflow run.',
})

export type PullRequestMinimal = Schema.Schema.Type<typeof PullRequestMinimalSchema>

export const ActionWorkflowRunSchema = Schema.Struct({
  actor: Schema.optionalKey(UserSchema),
  artifacts_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  cancel_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  conclusion: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  display_title: Schema.optionalKey(Schema.String),
  event: Schema.optionalKey(Schema.String),
  head_branch: Schema.optionalKey(Schema.String),
  head_repository: Schema.optionalKey(RepositorySchema),
  head_sha: Schema.optionalKey(Schema.String),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  jobs_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  logs_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  path: Schema.optionalKey(Schema.String),
  previous_attempt_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'PreviousAttemptURL is the API URL of the previous attempt of this run, e.g. ".../actions/runs/{run_id}/attempts/{attempt-1}".\nIt is set only when the current attempt is > 1 (i.e. a rerun). For the first attempt, or for legacy runs that pre-date ActionRunAttempt, it is null.',
    }),
  ),
  pull_requests: Schema.optionalKey(Schema.Array(PullRequestMinimalSchema)),
  repository: Schema.optionalKey(RepositorySchema),
  repository_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  rerun_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  run_attempt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'RunAttempt is 1-based for runs created after ActionRunAttempt was introduced.\nA value of 0 is a legacy-only sentinel for runs created before attempts existed\nand indicates no corresponding /attempts/{n} resource is available.',
      }),
  ),
  run_number: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(Schema.String),
  trigger_actor: Schema.optionalKey(UserSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ description: 'ActionWorkflowRun represents a WorkflowRun' })

export type ActionWorkflowRun = Schema.Schema.Type<typeof ActionWorkflowRunSchema>

export const ActionArtifactSchema = Schema.Struct({
  archive_download_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  expired: Schema.optionalKey(Schema.Boolean),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  size_in_bytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  workflow_run: Schema.optionalKey(ActionWorkflowRunSchema),
}).annotate({ description: 'ActionArtifact represents a ActionArtifact' })

export type ActionArtifact = Schema.Schema.Type<typeof ActionArtifactSchema>

export const ActionArtifactsResponseSchema = Schema.Struct({
  artifacts: Schema.optionalKey(Schema.Array(ActionArtifactSchema)),
  total_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'ActionArtifactsResponse returns ActionArtifacts' })

export type ActionArtifactsResponse = Schema.Schema.Type<typeof ActionArtifactsResponseSchema>

export const ActionRunnerLabelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ description: 'ActionRunnerLabel represents a Runner Label' })

export type ActionRunnerLabel = Schema.Schema.Type<typeof ActionRunnerLabelSchema>

export const ActionRunnerSchema = Schema.Struct({
  busy: Schema.optionalKey(Schema.Boolean),
  disabled: Schema.optionalKey(Schema.Boolean),
  ephemeral: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  labels: Schema.optionalKey(Schema.Array(ActionRunnerLabelSchema)),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
}).annotate({ description: 'ActionRunner represents a Runner' })

export type ActionRunner = Schema.Schema.Type<typeof ActionRunnerSchema>

export const ActionRunnersResponseSchema = Schema.Struct({
  runners: Schema.optionalKey(Schema.Array(ActionRunnerSchema)),
  total_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'ActionRunnersResponse returns Runners' })

export type ActionRunnersResponse = Schema.Schema.Type<typeof ActionRunnersResponseSchema>

export const ActionTaskSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  display_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DisplayTitle is the display title for the workflow run',
    }),
  ),
  event: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Event is the type of event that triggered the workflow',
    }),
  ),
  head_branch: Schema.optionalKey(
    Schema.String.annotate({ description: 'HeadBranch is the branch that triggered the workflow' }),
  ),
  head_sha: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HeadSHA is the commit SHA that triggered the workflow',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the action task' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the name of the workflow' }),
  ),
  run_number: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'RunNumber is the sequential number of the workflow run' }),
  ),
  run_started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status indicates the current status of the workflow run',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for this workflow run',
    }),
  ),
  workflow_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'WorkflowID is the identifier of the workflow' }),
  ),
}).annotate({ description: 'ActionTask represents a ActionTask' })

export type ActionTask = Schema.Schema.Type<typeof ActionTaskSchema>

export const ActionTaskResponseSchema = Schema.Struct({
  total_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'TotalCount is the total number of workflow runs' }),
  ),
  workflow_runs: Schema.optionalKey(
    Schema.Array(ActionTaskSchema).annotate({
      description: 'Entries contains the list of workflow runs',
    }),
  ),
}).annotate({ description: 'ActionTaskResponse returns a ActionTask' })

export type ActionTaskResponse = Schema.Schema.Type<typeof ActionTaskResponseSchema>

export const ActionVariableSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String.annotate({ description: 'the value of the variable' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'the description of the variable' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'the name of the variable' })),
  owner_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'the owner to which the variable belongs' }),
  ),
  repo_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'the repository to which the variable belongs' }),
  ),
}).annotate({ description: 'ActionVariable return value of the query API' })

export type ActionVariable = Schema.Schema.Type<typeof ActionVariableSchema>

export const ActionWorkflowSchema = Schema.Struct({
  badge_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'BadgeURL is the URL for the workflow badge',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'HTMLURL is the web URL for viewing the workflow',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID is the unique identifier for the workflow' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the name of the workflow' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path is the file path of the workflow' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'State indicates if the workflow is active or disabled',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for this workflow',
    }),
  ),
}).annotate({ description: 'ActionWorkflow represents a ActionWorkflow' })

export type ActionWorkflow = Schema.Schema.Type<typeof ActionWorkflowSchema>

export const ActionWorkflowStepSchema = Schema.Struct({
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  conclusion: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  number: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(Schema.String),
}).annotate({ description: 'ActionWorkflowStep represents a step of a WorkflowJob' })

export type ActionWorkflowStep = Schema.Schema.Type<typeof ActionWorkflowStepSchema>

export const ActionWorkflowJobSchema = Schema.Struct({
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  conclusion: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  head_branch: Schema.optionalKey(Schema.String),
  head_sha: Schema.optionalKey(Schema.String),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.String)),
  name: Schema.optionalKey(Schema.String),
  run_attempt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  run_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  run_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  runner_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  runner_name: Schema.optionalKey(Schema.String),
  started_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  status: Schema.optionalKey(Schema.String),
  steps: Schema.optionalKey(Schema.Array(ActionWorkflowStepSchema)),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
}).annotate({ description: 'ActionWorkflowJob represents a WorkflowJob' })

export type ActionWorkflowJob = Schema.Schema.Type<typeof ActionWorkflowJobSchema>

export const ActionWorkflowJobsResponseSchema = Schema.Struct({
  jobs: Schema.optionalKey(Schema.Array(ActionWorkflowJobSchema)),
  total_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'ActionWorkflowJobsResponse returns ActionWorkflowJobs' })

export type ActionWorkflowJobsResponse = Schema.Schema.Type<typeof ActionWorkflowJobsResponseSchema>

export const ActionWorkflowResponseSchema = Schema.Struct({
  total_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  workflows: Schema.optionalKey(Schema.Array(ActionWorkflowSchema)),
}).annotate({ description: 'ActionWorkflowResponse returns a ActionWorkflow' })

export type ActionWorkflowResponse = Schema.Schema.Type<typeof ActionWorkflowResponseSchema>

export const ActionWorkflowRunsResponseSchema = Schema.Struct({
  total_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  workflow_runs: Schema.optionalKey(Schema.Array(ActionWorkflowRunSchema)),
}).annotate({ description: 'ActionWorkflowRunsResponse returns ActionWorkflowRuns' })

export type ActionWorkflowRunsResponse = Schema.Schema.Type<typeof ActionWorkflowRunsResponseSchema>

export const AttachmentSchema = Schema.Struct({
  browser_download_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'DownloadURL is the URL to download the attachment',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Created is the time when the attachment was uploaded' }),
  ),
  digest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Digest is the SHA-256 of the content as "sha256:{hex}", omitted when not recorded at upload',
    }),
  ),
  download_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'DownloadCount is the number of times the attachment has been downloaded',
      }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the attachment' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the filename of the attachment' }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Size is the file size in bytes' }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UUID is the unique identifier for the attachment file',
    }),
  ),
}).annotate({ description: 'Attachment a generic attachment' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const CommentSchema = Schema.Struct({
  assets: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({
      description: 'Attachments contains files attached to the comment',
    }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body contains the comment text content' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'HTMLURL is the web URL for viewing the comment',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the comment' }),
  ),
  issue_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'IssueURL is the API URL for the issue',
    }),
  ),
  pull_request_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'PRURL is the API URL for the pull request (if applicable)',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Comment represents a comment on a commit or issue' })

export type Comment = Schema.Schema.Type<typeof CommentSchema>

export const ActivitySchema = Schema.Struct({
  act_user: Schema.optionalKey(UserSchema),
  act_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the user who performed the action' }),
  ),
  comment: Schema.optionalKey(CommentSchema),
  comment_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The ID of the comment associated with the activity (if applicable)',
      }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Additional content or details about the activity' }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the activity occurred' }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the activity' }),
  ),
  is_private: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this activity is from a private repository' }),
  ),
  op_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'the type of action' }),
  ),
  ref_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the git reference (branch/tag) associated with the activity',
    }),
  ),
  repo: Schema.optionalKey(RepositorySchema),
  repo_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the repository associated with the activity' }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The ID of the user who receives/sees this activity' }),
  ),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const RepoWritePermissionSchema = Schema.Literals(['read', 'write', 'admin'])

export type RepoWritePermission = Schema.Schema.Type<typeof RepoWritePermissionSchema>

export const AddCollaboratorOptionSchema = Schema.Struct({
  permission: Schema.optionalKey(
    RepoWritePermissionSchema.annotate({
      description: 'Permission level to grant the collaborator',
    }),
  ),
}).annotate({
  description: 'AddCollaboratorOption options when adding a user as a collaborator of a repository',
})

export type AddCollaboratorOption = Schema.Schema.Type<typeof AddCollaboratorOptionSchema>

export const AddTimeOptionSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  time: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'time in seconds' }),
  user_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'username of the user who spent the time working on the issue (optional)',
    }),
  ),
}).annotate({ description: 'AddTimeOption options for adding time to an issue' })

export type AddTimeOption = Schema.Schema.Type<typeof AddTimeOptionSchema>

export const AddToMergeQueueOptionSchema = Schema.Struct({
  head_commit_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only add the pull request if its head is still this commit',
    }),
  ),
  jump: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Put the pull request at the front of the queue, even if already queued, requires repository admin',
    }),
  ),
}).annotate({
  description: 'AddToMergeQueueOption options for adding a pull request to the merge queue',
})

export type AddToMergeQueueOption = Schema.Schema.Type<typeof AddToMergeQueueOptionSchema>

export const AnnotatedTagObjectSchema = Schema.Struct({
  sha: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA hash of the tagged object' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the tagged object (e.g., commit, tree)' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to access the tagged object',
    }),
  ),
}).annotate({ description: 'AnnotatedTagObject contains meta information of the tag object' })

export type AnnotatedTagObject = Schema.Schema.Type<typeof AnnotatedTagObjectSchema>

export const CommitUserSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({ description: 'Date is the commit date in string format' }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "Email is the person's email address" }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "Name is the person's name" })),
})

export type CommitUser = Schema.Schema.Type<typeof CommitUserSchema>

export const PayloadUserSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Full name of the commit author' }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'username of the user' })),
}).annotate({ description: 'PayloadUser represents the author or committer of a commit' })

export type PayloadUser = Schema.Schema.Type<typeof PayloadUserSchema>

export const PayloadCommitVerificationSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.String.annotate({ description: 'The signed payload content' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reason for the verification status' }),
  ),
  signature: Schema.optionalKey(
    Schema.String.annotate({ description: 'The GPG signature of the commit' }),
  ),
  signer: Schema.optionalKey(PayloadUserSchema),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the commit signature is verified' }),
  ),
}).annotate({
  description: 'PayloadCommitVerification represents the GPG verification of a commit',
})

export type PayloadCommitVerification = Schema.Schema.Type<typeof PayloadCommitVerificationSchema>

export const AnnotatedTagSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message associated with the annotated tag' }),
  ),
  object: Schema.optionalKey(AnnotatedTagObjectSchema),
  sha: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA hash of the annotated tag' }),
  ),
  tag: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the annotated tag' })),
  tagger: Schema.optionalKey(CommitUserSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to access the annotated tag',
    }),
  ),
  verification: Schema.optionalKey(PayloadCommitVerificationSchema),
}).annotate({ description: 'AnnotatedTag represents an annotated tag' })

export type AnnotatedTag = Schema.Schema.Type<typeof AnnotatedTagSchema>

export const IdentitySchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "Email is the person's email address" }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "Name is the person's name" })),
}).annotate({ description: "Identity for a person's identity like an author or committer" })

export type Identity = Schema.Schema.Type<typeof IdentitySchema>

export const CommitDateOptionsSchema = Schema.Struct({
  author: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Author is the author date for the commit' }),
  ),
  committer: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Committer is the committer date for the commit' }),
  ),
}).annotate({
  description: 'CommitDateOptions store dates for GIT_AUTHOR_DATE and GIT_COMMITTER_DATE',
})

export type CommitDateOptions = Schema.Schema.Type<typeof CommitDateOptionsSchema>

export const ApplyDiffPatchFileOptionsSchema = Schema.Struct({
  author: Schema.optionalKey(IdentitySchema),
  branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
    }),
  ),
  committer: Schema.optionalKey(IdentitySchema),
  content: Schema.String,
  dates: Schema.optionalKey(CommitDateOptionsSchema),
  force_push: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'force_push (optional) will do a force-push if the new branch already exists',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
    }),
  ),
  new_branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
    }),
  ),
  signoff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
    }),
  ),
}).annotate({
  description:
    'ApplyDiffPatchFileOptions options for applying a diff patch\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
})

export type ApplyDiffPatchFileOptions = Schema.Schema.Type<typeof ApplyDiffPatchFileOptionsSchema>

export const BadgeSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  image_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  slug: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Badge represents a user badge' })

export type Badge = Schema.Schema.Type<typeof BadgeSchema>

export const PayloadCommitSchema = Schema.Struct({
  added: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of files added in this commit' }),
  ),
  author: Schema.optionalKey(PayloadUserSchema),
  committer: Schema.optionalKey(PayloadUserSchema),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'sha1 hash of the commit' })),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'The commit message' })),
  modified: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of files modified in this commit' }),
  ),
  removed: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of files removed in this commit' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the commit was made' }),
  ),
  tree_id: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to view this commit',
    }),
  ),
  verification: Schema.optionalKey(PayloadCommitVerificationSchema),
}).annotate({ description: 'PayloadCommit represents a commit' })

export type PayloadCommit = Schema.Schema.Type<typeof PayloadCommitSchema>

export const BranchSchema = Schema.Struct({
  commit: Schema.optionalKey(PayloadCommitSchema),
  effective_branch_protection_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'EffectiveBranchProtectionName is the name of the effective branch protection rule',
    }),
  ),
  enable_status_check: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'EnableStatusCheck indicates if status checks are enabled',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name is the branch name' })),
  protected: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Protected indicates if the branch is protected' }),
  ),
  required_approvals: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'RequiredApprovals is the number of required approvals for pull requests',
      }),
  ),
  status_check_contexts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'StatusCheckContexts contains the list of required status check contexts',
    }),
  ),
  user_can_merge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'UserCanMerge indicates if the current user can merge to this branch',
    }),
  ),
  user_can_push: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'UserCanPush indicates if the current user can push to this branch',
    }),
  ),
}).annotate({ description: 'Branch represents a repository branch' })

export type Branch = Schema.Schema.Type<typeof BranchSchema>

export const MergeQueueGroupingStrategySchema = Schema.Literals(['ALLGREEN', 'HEADGREEN'])

export type MergeQueueGroupingStrategy = Schema.Schema.Type<typeof MergeQueueGroupingStrategySchema>

export const MergeQueueMergeMethodSchema = Schema.Literals([
  'merge',
  'rebase',
  'rebase-merge',
  'squash',
])

export type MergeQueueMergeMethod = Schema.Schema.Type<typeof MergeQueueMergeMethodSchema>

export const BranchProtectionMergeQueueSchema = Schema.Struct({
  check_response_timeout_minutes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Minutes after which required checks that did not report count as failed',
      }),
  ),
  grouping_strategy: Schema.optionalKey(
    MergeQueueGroupingStrategySchema.annotate({
      description:
        'ALLGREEN requires every entry to pass, HEADGREEN only the last entry of a group',
    }),
  ),
  max_entries_to_build: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
      }),
  ),
  max_entries_to_merge: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Maximum number of pull requests merged together' }),
  ),
  merge_method: Schema.optionalKey(
    MergeQueueMergeMethodSchema.annotate({ description: 'merge, rebase, rebase-merge or squash' }),
  ),
  min_entries_to_merge: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Minimum number of pull requests merged together' }),
  ),
  min_entries_to_merge_wait_minutes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Minutes to wait for the minimum group size before merging anyway',
      }),
  ),
}).annotate({
  description: 'BranchProtectionMergeQueue holds the merge queue settings of a branch protection',
})

export type BranchProtectionMergeQueue = Schema.Schema.Type<typeof BranchProtectionMergeQueueSchema>

export const BranchProtectionSchema = Schema.Struct({
  approvals_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  approvals_whitelist_username: Schema.optionalKey(Schema.Array(Schema.String)),
  block_admin_merge_override: Schema.optionalKey(Schema.Boolean),
  block_on_codeowner_reviews: Schema.optionalKey(Schema.Boolean),
  block_on_official_review_requests: Schema.optionalKey(Schema.Boolean),
  block_on_outdated_branch: Schema.optionalKey(Schema.Boolean),
  block_on_rejected_reviews: Schema.optionalKey(Schema.Boolean),
  branch_name: Schema.optionalKey(Schema.String),
  bypass_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  bypass_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deletion_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  deletion_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  dismiss_stale_approvals: Schema.optionalKey(Schema.Boolean),
  enable_approvals_whitelist: Schema.optionalKey(Schema.Boolean),
  enable_bypass_allowlist: Schema.optionalKey(Schema.Boolean),
  enable_deletion: Schema.optionalKey(Schema.Boolean),
  enable_deletion_allowlist: Schema.optionalKey(Schema.Boolean),
  enable_force_push: Schema.optionalKey(Schema.Boolean),
  enable_force_push_allowlist: Schema.optionalKey(Schema.Boolean),
  enable_merge_whitelist: Schema.optionalKey(Schema.Boolean),
  enable_push: Schema.optionalKey(Schema.Boolean),
  enable_push_whitelist: Schema.optionalKey(Schema.Boolean),
  enable_status_check: Schema.optionalKey(Schema.Boolean),
  force_push_allowlist_deploy_keys: Schema.optionalKey(Schema.Boolean),
  force_push_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  force_push_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  ignore_stale_approvals: Schema.optionalKey(Schema.Boolean),
  merge_queue: Schema.optionalKey(BranchProtectionMergeQueueSchema),
  merge_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  merge_whitelist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  priority: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Priority is the priority of this branch protection rule' }),
  ),
  protected_file_patterns: Schema.optionalKey(Schema.String),
  push_whitelist_deploy_keys: Schema.optionalKey(Schema.Boolean),
  push_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  push_whitelist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  require_merge_queue: Schema.optionalKey(Schema.Boolean),
  require_signed_commits: Schema.optionalKey(Schema.Boolean),
  required_approvals: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  rule_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'RuleName is the name of the branch protection rule' }),
  ),
  status_check_contexts: Schema.optionalKey(Schema.Array(Schema.String)),
  unprotected_file_patterns: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'BranchProtection represents a branch protection for a repository' })

export type BranchProtection = Schema.Schema.Type<typeof BranchProtectionSchema>

export const BranchProtectionMergeQueueOptionSchema = Schema.Struct({
  check_response_timeout_minutes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Minutes after which required checks that did not report count as failed',
      }),
  ),
  grouping_strategy: Schema.optionalKey(
    MergeQueueGroupingStrategySchema.annotate({
      description:
        'ALLGREEN requires every entry to pass, HEADGREEN only the last entry of a group',
    }),
  ),
  max_entries_to_build: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
      }),
  ),
  max_entries_to_merge: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Maximum number of pull requests merged together' }),
  ),
  merge_method: Schema.optionalKey(
    MergeQueueMergeMethodSchema.annotate({ description: 'merge, rebase, rebase-merge or squash' }),
  ),
  min_entries_to_merge: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Minimum number of pull requests merged together' }),
  ),
  min_entries_to_merge_wait_minutes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Minutes to wait for the minimum group size before merging anyway',
      }),
  ),
}).annotate({
  description:
    'BranchProtectionMergeQueueOption sets merge queue settings of a branch protection, unset fields are kept',
})

export type BranchProtectionMergeQueueOption = Schema.Schema.Type<
  typeof BranchProtectionMergeQueueOptionSchema
>

export const ChangeFileOperationSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'new or updated file content, it must be base64 encoded',
    }),
  ),
  from_path: Schema.optionalKey(
    Schema.String.annotate({ description: 'old path of the file to move' }),
  ),
  operation: Schema.Literals(['create', 'update', 'upload', 'rename', 'delete']).annotate({
    description:
      'indicates what to do with the file: "create" for creating a new file, "update" for updating an existing file,\n"upload" for creating or updating a file, "rename" for renaming a file, and "delete" for deleting an existing file.',
  }),
  path: Schema.String.annotate({ description: 'path to the existing or new file' }),
  sha: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'the blob ID (SHA) for the file that already exists, required for changing existing files',
    }),
  ),
}).annotate({ description: 'ChangeFileOperation for creating, updating or deleting a file' })

export type ChangeFileOperation = Schema.Schema.Type<typeof ChangeFileOperationSchema>

export const ChangeFilesOptionsSchema = Schema.Struct({
  author: Schema.optionalKey(IdentitySchema),
  branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
    }),
  ),
  committer: Schema.optionalKey(IdentitySchema),
  dates: Schema.optionalKey(CommitDateOptionsSchema),
  files: Schema.Array(ChangeFileOperationSchema).annotate({
    description: 'list of file operations',
  }),
  force_push: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'force_push (optional) will do a force-push if the new branch already exists',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
    }),
  ),
  new_branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
    }),
  ),
  signoff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
    }),
  ),
}).annotate({
  description:
    'ChangeFilesOptions options for creating, updating or deleting multiple files\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
})

export type ChangeFilesOptions = Schema.Schema.Type<typeof ChangeFilesOptionsSchema>

export const ChangedFileSchema = Schema.Struct({
  additions: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of lines added to the file' }),
  ),
  changes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total number of changes to the file' }),
  ),
  contents_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The API URL to get the file contents',
    }),
  ),
  deletions: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of lines deleted from the file' }),
  ),
  filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the changed file' }),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The HTML URL to view the file changes',
    }),
  ),
  previous_filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'The previous filename if the file was renamed' }),
  ),
  raw_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The raw URL to download the file',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the file change (added, modified, deleted, etc.)',
    }),
  ),
}).annotate({
  description: 'ChangedFile store information about files affected by the pull request',
})

export type ChangedFile = Schema.Schema.Type<typeof ChangedFileSchema>

export const CodeSearchTextMatchTermSchema = Schema.Struct({
  indices: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'Start and end UTF-8 byte offsets in the fragment, end-exclusive' }),
  ),
  text: Schema.optionalKey(Schema.String),
})

export type CodeSearchTextMatchTerm = Schema.Schema.Type<typeof CodeSearchTextMatchTermSchema>

export const CodeSearchTextMatchSchema = Schema.Struct({
  fragment: Schema.optionalKey(Schema.String),
  matches: Schema.optionalKey(Schema.Array(CodeSearchTextMatchTermSchema)),
  object_type: Schema.optionalKey(Schema.String),
  object_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  property: Schema.optionalKey(Schema.String),
})

export type CodeSearchTextMatch = Schema.Schema.Type<typeof CodeSearchTextMatchSchema>

export const CodeSearchResultItemSchema = Schema.Struct({
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'File URL at the searched commit',
    }),
  ),
  language: Schema.optionalKey(
    Schema.String.annotate({ description: 'Programming language (Gitea extension)' }),
  ),
  name: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  repository: Schema.optionalKey(RepositorySchema),
  text_matches: Schema.optionalKey(Schema.Array(CodeSearchTextMatchSchema)),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Contents API URL at the searched commit',
    }),
  ),
})

export type CodeSearchResultItem = Schema.Schema.Type<typeof CodeSearchResultItemSchema>

export const CodeSearchResultsSchema = Schema.Struct({
  incomplete_results: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Search stopped early' }),
  ),
  items: Schema.optionalKey(Schema.Array(CodeSearchResultItemSchema)),
  total_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type CodeSearchResults = Schema.Schema.Type<typeof CodeSearchResultsSchema>

export const CommitStatusStateSchema = Schema.Literals([
  'pending',
  'running',
  'success',
  'error',
  'failure',
  'warning',
  'skipped',
])

export type CommitStatusState = Schema.Schema.Type<typeof CommitStatusStateSchema>

export const CommitStatusSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Context is the unique context identifier for the status',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  creator: Schema.optionalKey(UserSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description provides a brief description of the status',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the commit status' }),
  ),
  status: Schema.optionalKey(
    CommitStatusStateSchema.annotate({
      description:
        'State represents the status state (pending, running, success, error, failure, warning, skipped)',
    }),
  ),
  target_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'TargetURL is the URL to link to for more details',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for this status',
    }),
  ),
}).annotate({ description: 'CommitStatus holds a single status of a single Commit' })

export type CommitStatus = Schema.Schema.Type<typeof CommitStatusSchema>

export const CombinedStatusSchema = Schema.Struct({
  commit_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'CommitURL is the API URL for the commit',
    }),
  ),
  repository: Schema.optionalKey(RepositorySchema),
  sha: Schema.optionalKey(
    Schema.String.annotate({ description: 'SHA is the commit SHA this status applies to' }),
  ),
  state: Schema.optionalKey(
    CommitStatusStateSchema.annotate({ description: 'State is the overall combined status state' }),
  ),
  statuses: Schema.optionalKey(
    Schema.Array(CommitStatusSchema).annotate({
      description: 'Statuses contains all individual commit statuses',
    }),
  ),
  total_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'TotalCount is the total number of statuses' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for this combined status',
    }),
  ),
}).annotate({
  description: 'CombinedStatus holds the combined state of several statuses for a single commit',
})

export type CombinedStatus = Schema.Schema.Type<typeof CombinedStatusSchema>

export const CommitMetaSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Created is the time when the commit was created' }),
  ),
  sha: Schema.optionalKey(Schema.String.annotate({ description: 'SHA is the commit SHA hash' })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for the commit',
    }),
  ),
})

export type CommitMeta = Schema.Schema.Type<typeof CommitMetaSchema>

export const RepoCommitSchema = Schema.Struct({
  author: Schema.optionalKey(CommitUserSchema),
  committer: Schema.optionalKey(CommitUserSchema),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message is the commit message' }),
  ),
  tree: Schema.optionalKey(CommitMetaSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for the commit',
    }),
  ),
  verification: Schema.optionalKey(PayloadCommitVerificationSchema),
})

export type RepoCommit = Schema.Schema.Type<typeof RepoCommitSchema>

export const CommitAffectedFilesSchema = Schema.Struct({
  filename: Schema.optionalKey(
    Schema.String.annotate({ description: 'Filename is the path of the affected file' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status indicates how the file was affected (added, modified, deleted)',
    }),
  ),
}).annotate({
  description: 'CommitAffectedFiles store information about files affected by the commit',
})

export type CommitAffectedFiles = Schema.Schema.Type<typeof CommitAffectedFilesSchema>

export const CommitStatsSchema = Schema.Struct({
  additions: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Additions is the number of lines added' }),
  ),
  deletions: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deletions is the number of lines deleted' }),
  ),
  total: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Total is the total number of lines changed' }),
  ),
}).annotate({ description: 'CommitStats is statistics for a RepoCommit' })

export type CommitStats = Schema.Schema.Type<typeof CommitStatsSchema>

export const CommitSchema = Schema.Struct({
  author: Schema.optionalKey(UserSchema),
  commit: Schema.optionalKey(RepoCommitSchema),
  committer: Schema.optionalKey(UserSchema),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Created is the time when the commit was created' }),
  ),
  files: Schema.optionalKey(
    Schema.Array(CommitAffectedFilesSchema).annotate({
      description: 'Files contains information about files affected by the commit',
    }),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'HTMLURL is the web URL for viewing the commit',
    }),
  ),
  parents: Schema.optionalKey(
    Schema.Array(CommitMetaSchema).annotate({
      description: 'Parents contains the parent commit information',
    }),
  ),
  sha: Schema.optionalKey(Schema.String.annotate({ description: 'SHA is the commit SHA hash' })),
  stats: Schema.optionalKey(CommitStatsSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for the commit',
    }),
  ),
})

export type Commit = Schema.Schema.Type<typeof CommitSchema>

export const CompareSchema = Schema.Struct({
  commits: Schema.optionalKey(Schema.Array(CommitSchema)),
  total_commits: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type Compare = Schema.Schema.Type<typeof CompareSchema>

export const FileLinksResponseSchema = Schema.Struct({
  git: Schema.optionalKey(
    Schema.String.annotate({ description: 'GitURL is the Git API URL for this file' }),
  ),
  html: Schema.optionalKey(
    Schema.String.annotate({ description: 'HTMLURL is the web URL for this file' }),
  ),
  self: Schema.optionalKey(
    Schema.String.annotate({ description: 'Self is the API URL for this file' }),
  ),
}).annotate({ description: "FileLinksResponse contains the links for a repo's file" })

export type FileLinksResponse = Schema.Schema.Type<typeof FileLinksResponseSchema>

export const ContentsResponseSchema = Schema.Struct({
  _links: Schema.optionalKey(FileLinksResponseSchema),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: '`content` is populated when `type` is `file`, otherwise null',
    }),
  ),
  download_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'DownloadURL is the direct download URL for this file',
    }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({
      description: '`encoding` is populated when `type` is `file`, otherwise null',
    }),
  ),
  git_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'GitURL is the Git API URL for this blob or tree',
    }),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'HTMLURL is the web URL for this file or directory',
    }),
  ),
  last_author_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  last_commit_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LastCommitMessage is the message of the last commit that affected this file',
    }),
  ),
  last_commit_sha: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LastCommitSHA is the SHA of the last commit that affected this file',
    }),
  ),
  last_committer_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  lfs_oid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LfsOid is the Git LFS object ID if this file is stored in LFS',
    }),
  ),
  lfs_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'LfsSize is the file size if this file is stored in LFS' }),
  ),
  mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`mode` is the Git file mode as an octal string, e.g. `100644` (regular), `100755` (executable), `120000` (symlink), `160000` (submodule)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the file or directory name' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path is the full path to the file or directory' }),
  ),
  sha: Schema.optionalKey(
    Schema.String.annotate({ description: 'SHA is the Git blob or tree SHA' }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Size is the file size in bytes' }),
  ),
  submodule_git_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: '`submodule_git_url` is populated when `type` is `submodule`, otherwise null',
    }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description: '`target` is populated when `type` is `symlink`, otherwise null',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: '`type` will be `file`, `dir`, `symlink`, or `submodule`',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for this file or directory',
    }),
  ),
}).annotate({
  description:
    "ContentsResponse contains information about a repo's entry's (dir, file, symlink, submodule) metadata and content",
})

export type ContentsResponse = Schema.Schema.Type<typeof ContentsResponseSchema>

export const ContentsExtResponseSchema = Schema.Struct({
  dir_contents: Schema.optionalKey(
    Schema.Array(ContentsResponseSchema).annotate({
      description: 'DirContents contains directory listing when the path represents a directory',
    }),
  ),
  file_contents: Schema.optionalKey(ContentsResponseSchema),
})

export type ContentsExtResponse = Schema.Schema.Type<typeof ContentsExtResponseSchema>

export const CreateAccessTokenOptionSchema = Schema.Struct({
  name: Schema.String,
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      jsonSchemaExamples: [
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
}).annotate({ description: 'CreateAccessTokenOption options when create access token' })

export type CreateAccessTokenOption = Schema.Schema.Type<typeof CreateAccessTokenOptionSchema>

export const CreateActionWorkflowDispatchSchema = Schema.Struct({
  inputs: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  ref: Schema.String.annotate({ jsonSchemaExamples: ['refs/heads/main'] }),
}).annotate({
  description:
    'CreateActionWorkflowDispatch represents the payload for triggering a workflow dispatch event',
})

export type CreateActionWorkflowDispatch = Schema.Schema.Type<
  typeof CreateActionWorkflowDispatchSchema
>

export const CreateBranchProtectionOptionSchema = Schema.Struct({
  approvals_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  approvals_whitelist_username: Schema.optionalKey(Schema.Array(Schema.String)),
  block_admin_merge_override: Schema.optionalKey(Schema.Boolean),
  block_on_codeowner_reviews: Schema.optionalKey(Schema.Boolean),
  block_on_official_review_requests: Schema.optionalKey(Schema.Boolean),
  block_on_outdated_branch: Schema.optionalKey(Schema.Boolean),
  block_on_rejected_reviews: Schema.optionalKey(Schema.Boolean),
  branch_name: Schema.optionalKey(Schema.String),
  bypass_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  bypass_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  deletion_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  deletion_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  dismiss_stale_approvals: Schema.optionalKey(Schema.Boolean),
  enable_approvals_whitelist: Schema.optionalKey(Schema.Boolean),
  enable_bypass_allowlist: Schema.optionalKey(Schema.Boolean),
  enable_deletion: Schema.optionalKey(Schema.Boolean),
  enable_deletion_allowlist: Schema.optionalKey(Schema.Boolean),
  enable_force_push: Schema.optionalKey(Schema.Boolean),
  enable_force_push_allowlist: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'EnableForcePushAllowlist only takes effect when enable_force_push is true',
    }),
  ),
  enable_merge_whitelist: Schema.optionalKey(Schema.Boolean),
  enable_push: Schema.optionalKey(Schema.Boolean),
  enable_push_whitelist: Schema.optionalKey(Schema.Boolean),
  enable_status_check: Schema.optionalKey(Schema.Boolean),
  force_push_allowlist_deploy_keys: Schema.optionalKey(Schema.Boolean),
  force_push_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  force_push_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  ignore_stale_approvals: Schema.optionalKey(Schema.Boolean),
  merge_queue: Schema.optionalKey(BranchProtectionMergeQueueOptionSchema),
  merge_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  merge_whitelist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  priority: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  protected_file_patterns: Schema.optionalKey(Schema.String),
  push_whitelist_deploy_keys: Schema.optionalKey(Schema.Boolean),
  push_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  push_whitelist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  require_merge_queue: Schema.optionalKey(Schema.Boolean),
  require_signed_commits: Schema.optionalKey(Schema.Boolean),
  required_approvals: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  rule_name: Schema.optionalKey(Schema.String),
  status_check_contexts: Schema.optionalKey(Schema.Array(Schema.String)),
  unprotected_file_patterns: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'CreateBranchProtectionOption options for creating a branch protection',
})

export type CreateBranchProtectionOption = Schema.Schema.Type<
  typeof CreateBranchProtectionOptionSchema
>

export const CreateBranchRepoOptionSchema = Schema.Struct({
  new_branch_name: Schema.String.annotate({ description: 'Name of the branch to create' }),
  old_branch_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the old branch to create from' }),
  ),
  old_ref_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the old branch/tag/commit to create from' }),
  ),
}).annotate({
  description: 'CreateBranchRepoOption options when creating a branch in a repository',
})

export type CreateBranchRepoOption = Schema.Schema.Type<typeof CreateBranchRepoOptionSchema>

export const CreateDeployKeyTokenOptionSchema = Schema.Struct({
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Describe if the token has only read access or read/write',
    }),
  ),
  title: Schema.String.annotate({ description: 'Title of the token to add' }),
})

export type CreateDeployKeyTokenOption = Schema.Schema.Type<typeof CreateDeployKeyTokenOptionSchema>

export const CreateEmailOptionSchema = Schema.Struct({
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'email addresses to add' }),
  ),
}).annotate({ description: 'CreateEmailOption options when creating email addresses' })

export type CreateEmailOption = Schema.Schema.Type<typeof CreateEmailOptionSchema>

export const CreateFileOptionsSchema = Schema.Struct({
  author: Schema.optionalKey(IdentitySchema),
  branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
    }),
  ),
  committer: Schema.optionalKey(IdentitySchema),
  content: Schema.String.annotate({ description: 'content must be base64 encoded' }),
  dates: Schema.optionalKey(CommitDateOptionsSchema),
  force_push: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'force_push (optional) will do a force-push if the new branch already exists',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
    }),
  ),
  new_branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
    }),
  ),
  signoff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
    }),
  ),
}).annotate({
  description:
    'CreateFileOptions options for creating a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
})

export type CreateFileOptions = Schema.Schema.Type<typeof CreateFileOptionsSchema>

export const CreateForkOptionSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of the forked repository' }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({ description: 'organization name, if forking into an organization' }),
  ),
}).annotate({ description: 'CreateForkOption options for creating a fork' })

export type CreateForkOption = Schema.Schema.Type<typeof CreateForkOptionSchema>

export const CreateGPGKeyOptionSchema = Schema.Struct({
  armored_public_key: Schema.String.annotate({ description: 'An armored GPG key to add' }),
  armored_signature: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional armored signature for the GPG key' }),
  ),
}).annotate({ description: 'CreateGPGKeyOption options create user GPG key' })

export type CreateGPGKeyOption = Schema.Schema.Type<typeof CreateGPGKeyOptionSchema>

export const CreateHookOptionConfigSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description:
    'CreateHookOptionConfig has all config options in it\nrequired are "content_type" and "url" Required',
})

export type CreateHookOptionConfig = Schema.Schema.Type<typeof CreateHookOptionConfigSchema>

export const CreateHookOptionSchema = Schema.Struct({
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the webhook should be active upon creation',
  }),
  authorization_header: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authorization header to include in webhook requests' }),
  ),
  branch_filter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Branch filter pattern to determine which branches trigger the webhook',
    }),
  ),
  config: CreateHookOptionConfigSchema,
  events: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of events that will trigger this webhook',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional human-readable name for the webhook' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({ description: 'The type of the webhook to create' }),
}).annotate({ description: 'CreateHookOption options when create a hook' })

export type CreateHookOption = Schema.Schema.Type<typeof CreateHookOptionSchema>

export const CreateIssueCommentOptionSchema = Schema.Struct({
  body: Schema.String.annotate({ description: 'Body is the comment text content' }),
}).annotate({ description: 'CreateIssueCommentOption options for creating a comment on an issue' })

export type CreateIssueCommentOption = Schema.Schema.Type<typeof CreateIssueCommentOptionSchema>

export const CreateIssueOptionSchema = Schema.Struct({
  assignee: Schema.optionalKey(
    Schema.String.annotate({ description: 'deprecated', jsonSchemaDeprecated: true }),
  ),
  assignees: Schema.optionalKey(Schema.Array(Schema.String)),
  body: Schema.optionalKey(Schema.String),
  closed: Schema.optionalKey(Schema.Boolean),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  labels: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'list of label ids' }),
  ),
  milestone: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'milestone id' }),
  ),
  projects: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'list of project ids' }),
  ),
  ref: Schema.optionalKey(Schema.String),
  title: Schema.String,
}).annotate({ description: 'CreateIssueOption options to create one issue' })

export type CreateIssueOption = Schema.Schema.Type<typeof CreateIssueOptionSchema>

export const CreateKeyOptionSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'An armored SSH key to add' }),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Describe if the key has only read access or read/write',
    }),
  ),
  title: Schema.String.annotate({ description: 'Title of the key to add' }),
})

export type CreateKeyOption = Schema.Schema.Type<typeof CreateKeyOptionSchema>

export const CreateLabelOptionSchema = Schema.Struct({
  color: Schema.String.annotate({ jsonSchemaExamples: ['#00aabb'] }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description provides additional context about the label's purpose",
    }),
  ),
  exclusive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  is_archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  name: Schema.String.annotate({ description: 'Name is the display name for the new label' }),
}).annotate({ description: 'CreateLabelOption options for creating a label' })

export type CreateLabelOption = Schema.Schema.Type<typeof CreateLabelOptionSchema>

export const StateTypeSchema = Schema.Literals(['open', 'closed'])

export type StateType = Schema.Schema.Type<typeof StateTypeSchema>

export const CreateMilestoneOptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description provides details about the milestone' }),
  ),
  due_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Deadline is the due date for the milestone' }),
  ),
  state: Schema.optionalKey(
    StateTypeSchema.annotate({ description: 'State indicates the initial state of the milestone' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title is the title of the new milestone' }),
  ),
}).annotate({ description: 'CreateMilestoneOption options for creating a milestone' })

export type CreateMilestoneOption = Schema.Schema.Type<typeof CreateMilestoneOptionSchema>

export const CreateOAuth2ApplicationOptionsSchema = Schema.Struct({
  confidential_client: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the client is confidential' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the OAuth2 application' }),
  ),
  redirect_uris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of allowed redirect URIs' }),
  ),
  skip_secondary_authorization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to skip secondary authorization' }),
  ),
}).annotate({
  description: 'CreateOAuth2ApplicationOptions holds options to create an oauth2 application',
})

export type CreateOAuth2ApplicationOptions = Schema.Schema.Type<
  typeof CreateOAuth2ApplicationOptionsSchema
>

export const CreateOrUpdateSecretOptionSchema = Schema.Struct({
  data: Schema.String.annotate({ description: 'Data of the secret to update' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the secret to update' }),
  ),
}).annotate({ description: 'CreateOrUpdateSecretOption options when creating or updating secret' })

export type CreateOrUpdateSecretOption = Schema.Schema.Type<typeof CreateOrUpdateSecretOptionSchema>

export const CreateOrgOptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the organization' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the organization' }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full display name of the organization' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location of the organization' }),
  ),
  repo_admin_change_team_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether repository administrators can change team access',
    }),
  ),
  username: Schema.String.annotate({ description: 'username of the organization' }),
  visibility: Schema.optionalKey(
    VisibilityStringSchema.annotate({
      description: 'possible values are `public` (default), `limited` or `private`',
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: 'The website URL of the organization' }),
  ),
}).annotate({ description: 'CreateOrgOption options for creating an organization' })

export type CreateOrgOption = Schema.Schema.Type<typeof CreateOrgOptionSchema>

export const CreateProjectColumnOptionSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Column color in 6-digit hex format, e.g. #FF0000' }),
  ),
  title: Schema.String,
}).annotate({
  description: 'CreateProjectColumnOption represents options for creating a project column',
})

export type CreateProjectColumnOption = Schema.Schema.Type<typeof CreateProjectColumnOptionSchema>

export const CreateProjectOptionSchema = Schema.Struct({
  card_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Card type: "text_only" or "images_and_text"' }),
  ),
  description: Schema.optionalKey(Schema.String),
  template_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Template type: "none", "basic_kanban" or "bug_triage"',
    }),
  ),
  title: Schema.String,
}).annotate({ description: 'CreateProjectOption represents options for creating a project' })

export type CreateProjectOption = Schema.Schema.Type<typeof CreateProjectOptionSchema>

export const ProjectWorkflowActionsSchema = Schema.Struct({
  add_label_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  column_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  issue_state: Schema.optionalKey(Schema.String.annotate({ description: '"close" or "reopen"' })),
  remove_label_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
}).annotate({
  description: 'ProjectWorkflowActions describes what a project workflow does to a matching item',
})

export type ProjectWorkflowActions = Schema.Schema.Type<typeof ProjectWorkflowActionsSchema>

export const ProjectWorkflowFiltersSchema = Schema.Struct({
  issue_type: Schema.optionalKey(
    Schema.String.annotate({ description: '"issue" or "pull_request", empty matches both' }),
  ),
  label_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'the item must have all of these labels' }),
  ),
  source_column_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'only for item_column_changed' }),
  ),
  target_column_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'only for item_column_changed' }),
  ),
}).annotate({
  description: 'ProjectWorkflowFilters restricts which items a project workflow runs for',
})

export type ProjectWorkflowFilters = Schema.Schema.Type<typeof ProjectWorkflowFiltersSchema>

export const CreateProjectWorkflowOptionSchema = Schema.Struct({
  actions: Schema.optionalKey(ProjectWorkflowActionsSchema),
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'defaults to true' })),
  event: Schema.String,
  filters: Schema.optionalKey(ProjectWorkflowFiltersSchema),
}).annotate({ description: 'CreateProjectWorkflowOption options for creating a project workflow' })

export type CreateProjectWorkflowOption = Schema.Schema.Type<
  typeof CreateProjectWorkflowOptionSchema
>

export const CreatePullRequestOptionSchema = Schema.Struct({
  allow_maintainer_edit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether maintainers can edit the pull request' }),
  ),
  assignee: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary assignee username' }),
  ),
  assignees: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of assignee usernames' }),
  ),
  base: Schema.optionalKey(
    Schema.String.annotate({ description: 'The base branch for the pull request' }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description body of the pull request' }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  head: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'The list of label IDs to assign to the pull request' }),
  ),
  milestone: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The milestone ID to assign to the pull request' }),
  ),
  reviewers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of reviewer usernames' }),
  ),
  team_reviewers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of team reviewer names' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the pull request' }),
  ),
}).annotate({ description: 'CreatePullRequestOption options when creating a pull request' })

export type CreatePullRequestOption = Schema.Schema.Type<typeof CreatePullRequestOptionSchema>

export const CreatePullReviewCommentSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  new_position: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'if comment to new file line or 0' }),
  ),
  old_position: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'if comment to old file line or 0' }),
  ),
  path: Schema.String.annotate({ description: 'the tree path' }),
}).annotate({ description: 'CreatePullReviewComment represent a review comment for creation api' })

export type CreatePullReviewComment = Schema.Schema.Type<typeof CreatePullReviewCommentSchema>

export const CreatePullReviewCommentReplyOptionsSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'CreatePullReviewCommentReplyOptions are options to reply to a pull request review comment',
})

export type CreatePullReviewCommentReplyOptions = Schema.Schema.Type<
  typeof CreatePullReviewCommentReplyOptionsSchema
>

export const ReviewStateTypeSchema = Schema.Literals([
  'APPROVED',
  'PENDING',
  'COMMENT',
  'REQUEST_CHANGES',
  'REQUEST_REVIEW',
])

export type ReviewStateType = Schema.Schema.Type<typeof ReviewStateTypeSchema>

export const CreatePullReviewOptionsSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  comments: Schema.optionalKey(Schema.Array(CreatePullReviewCommentSchema)),
  commit_id: Schema.optionalKey(Schema.String),
  event: Schema.optionalKey(ReviewStateTypeSchema),
}).annotate({ description: 'CreatePullReviewOptions are options to create a pull request review' })

export type CreatePullReviewOptions = Schema.Schema.Type<typeof CreatePullReviewOptionsSchema>

export const CreatePushMirrorOptionSchema = Schema.Struct({
  interval: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sync interval for automatic updates' }),
  ),
  remote_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The remote repository URL to push to' }),
  ),
  remote_password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The password for authentication with the remote repository',
    }),
  ),
  remote_username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The username for authentication with the remote repository',
    }),
  ),
  sync_on_commit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to sync on every commit' }),
  ),
})

export type CreatePushMirrorOption = Schema.Schema.Type<typeof CreatePushMirrorOptionSchema>

export const MakeLatestSchema = Schema.Literals(['true', 'false', 'legacy'])

export type MakeLatest = Schema.Schema.Type<typeof MakeLatestSchema>

export const CreateReleaseOptionSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The release notes or description' }),
  ),
  draft: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to create the release as a draft' }),
  ),
  make_latest: Schema.optionalKey(
    MakeLatestSchema.annotate({
      description:
        '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display title of the release' }),
  ),
  prerelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to mark the release as a prerelease' }),
  ),
  tag_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message for the git tag' }),
  ),
  tag_name: Schema.String,
  target_commitish: Schema.optionalKey(
    Schema.String.annotate({ description: 'The target commitish for the release' }),
  ),
}).annotate({ description: 'CreateReleaseOption options when creating a release' })

export type CreateReleaseOption = Schema.Schema.Type<typeof CreateReleaseOptionSchema>

export const CreateRepoOptionSchema = Schema.Struct({
  auto_init: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the repository should be auto-initialized?' }),
  ),
  default_branch: Schema.optionalKey(
    Schema.String.annotate({
      description: 'DefaultBranch of the repository (used when initializes and in template)',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the repository to create' }),
  ),
  gitignores: Schema.optionalKey(Schema.String.annotate({ description: 'Gitignores to use' })),
  issue_labels: Schema.optionalKey(Schema.String.annotate({ description: 'Label-Set to use' })),
  license: Schema.optionalKey(Schema.String.annotate({ description: 'License to use' })),
  name: Schema.String.annotate({ description: 'Name of the repository to create' }),
  object_format_name: Schema.optionalKey(
    ObjectFormatNameSchema.annotate({
      description:
        'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
    }),
  ),
  private: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the repository is private' }),
  ),
  readme: Schema.optionalKey(
    Schema.String.annotate({ description: 'Readme of the repository to create' }),
  ),
  template: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the repository is template' }),
  ),
  trust_model: Schema.optionalKey(
    Schema.Literals(['default', 'collaborator', 'committer', 'collaboratorcommitter']).annotate({
      description: 'TrustModel of the repository',
    }),
  ),
}).annotate({ description: 'CreateRepoOption options when creating repository' })

export type CreateRepoOption = Schema.Schema.Type<typeof CreateRepoOptionSchema>

export const CreateStatusOptionSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Context is the unique context identifier for the status',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description provides a brief description of the status',
    }),
  ),
  state: Schema.optionalKey(
    CommitStatusStateSchema.annotate({
      description:
        'State represents the status state to set (pending, running, success, error, failure, warning, skipped)',
    }),
  ),
  target_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'TargetURL is the URL to link to for more details',
    }),
  ),
}).annotate({
  description:
    'CreateStatusOption holds the information needed to create a new CommitStatus for a Commit',
})

export type CreateStatusOption = Schema.Schema.Type<typeof CreateStatusOptionSchema>

export const CreateTagOptionSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message to associate with the tag' }),
  ),
  tag_name: Schema.String.annotate({ description: 'The name of the tag to create' }),
  target: Schema.optionalKey(
    Schema.String.annotate({ description: 'The target commit SHA or branch name for the tag' }),
  ),
}).annotate({ description: 'CreateTagOption options when creating a tag' })

export type CreateTagOption = Schema.Schema.Type<typeof CreateTagOptionSchema>

export const CreateTagProtectionOptionSchema = Schema.Struct({
  name_pattern: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pattern to match tag names for protection' }),
  ),
  whitelist_teams: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of team names allowed to create/delete protected tags',
    }),
  ),
  whitelist_usernames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of usernames allowed to create/delete protected tags',
    }),
  ),
}).annotate({ description: 'CreateTagProtectionOption options for creating a tag protection' })

export type CreateTagProtectionOption = Schema.Schema.Type<typeof CreateTagProtectionOptionSchema>

export const CreateTeamOptionSchema = Schema.Struct({
  can_create_org_repo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the team can create repositories in the organization',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the team' }),
  ),
  includes_all_repositories: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the team has access to all repositories in the organization',
    }),
  ),
  name: Schema.String,
  permission: Schema.optionalKey(
    RepoWritePermissionSchema.annotate({
      description: 'All units have this permission (read/write/admin)',
    }),
  ),
  units: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
      jsonSchemaExamples: [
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
      jsonSchemaDeprecated: true,
    }),
  ),
  units_map: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      jsonSchemaExamples: [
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
  visibility: Schema.optionalKey(
    TeamVisibilitySchema.annotate({
      description:
        'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
    }),
  ),
}).annotate({ description: 'CreateTeamOption options for creating a team' })

export type CreateTeamOption = Schema.Schema.Type<typeof CreateTeamOptionSchema>

export const CreateUserOptionSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'For explicitly setting the user creation timestamp. Useful when users are\nmigrated from other systems. When omitted, the user\'s creation timestamp\nwill be set to "now".',
    }),
  ),
  email: Schema.String,
  full_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full display name of the user' }),
  ),
  login_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'identifier of the user, provided by the external authenticator (if configured)',
    }),
  ),
  must_change_password: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user must change password on first login',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plain text password for the user' }),
  ),
  restricted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user has restricted access privileges' }),
  ),
  send_notify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to send welcome notification email to the user',
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The authentication source ID to associate with the user' }),
  ),
  username: Schema.String.annotate({ description: 'username of the user' }),
  visibility: Schema.optionalKey(
    VisibilityStringSchema.annotate({
      description: 'User visibility level: public, limited, or private',
    }),
  ),
}).annotate({ description: 'CreateUserOption create user options' })

export type CreateUserOption = Schema.Schema.Type<typeof CreateUserOptionSchema>

export const CreateVariableOptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the variable to create' }),
  ),
  value: Schema.String.annotate({ description: 'Value of the variable to create' }),
}).annotate({ description: 'CreateVariableOption the option when creating variable' })

export type CreateVariableOption = Schema.Schema.Type<typeof CreateVariableOptionSchema>

export const CreateWikiPageOptionsSchema = Schema.Struct({
  content_base64: Schema.optionalKey(
    Schema.String.annotate({ description: 'content must be base64 encoded' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'optional commit message summarizing the change' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'page title. leave empty to keep unchanged' }),
  ),
}).annotate({ description: 'CreateWikiPageOptions form for creating wiki' })

export type CreateWikiPageOptions = Schema.Schema.Type<typeof CreateWikiPageOptionsSchema>

export const CronSchema = Schema.Struct({
  exec_times: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total number of times this cron task has been executed' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the cron task' })),
  next: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The next scheduled execution time' }),
  ),
  prev: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The previous execution time' }),
  ),
  schedule: Schema.optionalKey(
    Schema.String.annotate({ description: 'The cron schedule expression (e.g., "0 0 * * *")' }),
  ),
}).annotate({ description: 'Cron represents a Cron task' })

export type Cron = Schema.Schema.Type<typeof CronSchema>

export const UserMetaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the user' }),
  ),
  login: Schema.optionalKey(Schema.String.annotate({ description: 'The username of the user' })),
})

export type UserMeta = Schema.Schema.Type<typeof UserMetaSchema>

export const CurrentAccessTokenSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the token was created' }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the access token' }),
  ),
  last_used_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the token was last used' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the access token' })),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The scopes granted to this access token',
    }),
  ),
  user: Schema.optionalKey(UserMetaSchema),
})

export type CurrentAccessToken = Schema.Schema.Type<typeof CurrentAccessTokenSchema>

export const DeleteEmailOptionSchema = Schema.Struct({
  emails: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'email addresses to delete' }),
  ),
}).annotate({ description: 'DeleteEmailOption options when deleting email addresses' })

export type DeleteEmailOption = Schema.Schema.Type<typeof DeleteEmailOptionSchema>

export const DeleteFileOptionsSchema = Schema.Struct({
  author: Schema.optionalKey(IdentitySchema),
  branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
    }),
  ),
  committer: Schema.optionalKey(IdentitySchema),
  dates: Schema.optionalKey(CommitDateOptionsSchema),
  force_push: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'force_push (optional) will do a force-push if the new branch already exists',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
    }),
  ),
  new_branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
    }),
  ),
  sha: Schema.String.annotate({ description: 'the blob ID (SHA) for the file to delete' }),
  signoff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
    }),
  ),
}).annotate({
  description:
    'DeleteFileOptions options for deleting a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
})

export type DeleteFileOptions = Schema.Schema.Type<typeof DeleteFileOptionsSchema>

export const DeployKeySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Created is the time when the deploy-key was added' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: "Fingerprint is the key's fingerprint" }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the deploy-key' }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Key contains the actual SSH key content' }),
  ),
  key_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'KeyID is the associated public key ID' }),
  ),
  key_type: Schema.optionalKey(
    Schema.Literals(['ssh', 'token']).annotate({
      description: 'Type tells whether the key authenticates over SSH or with a token over HTTPS',
    }),
  ),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'ReadOnly indicates if the key has read-only access' }),
  ),
  repository: Schema.optionalKey(RepositorySchema),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title is the human-readable name for the key' }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token is the plaintext token of an HTTPS key, only returned when it is created',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for this deploy-key',
    }),
  ),
})

export type DeployKey = Schema.Schema.Type<typeof DeployKeySchema>

export const DismissPullReviewOptionsSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  priors: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description: 'DismissPullReviewOptions are options to dismiss a pull request review',
})

export type DismissPullReviewOptions = Schema.Schema.Type<typeof DismissPullReviewOptionsSchema>

export const EditActionRunnerOptionSchema = Schema.Struct({ disabled: Schema.Boolean })

export type EditActionRunnerOption = Schema.Schema.Type<typeof EditActionRunnerOptionSchema>

export const EditAttachmentOptionsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the new filename for the attachment' }),
  ),
}).annotate({ description: 'EditAttachmentOptions options for editing attachments' })

export type EditAttachmentOptions = Schema.Schema.Type<typeof EditAttachmentOptionsSchema>

export const EditBranchProtectionOptionSchema = Schema.Struct({
  approvals_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  approvals_whitelist_username: Schema.optionalKey(Schema.Array(Schema.String)),
  block_admin_merge_override: Schema.optionalKey(Schema.Boolean),
  block_on_codeowner_reviews: Schema.optionalKey(Schema.Boolean),
  block_on_official_review_requests: Schema.optionalKey(Schema.Boolean),
  block_on_outdated_branch: Schema.optionalKey(Schema.Boolean),
  block_on_rejected_reviews: Schema.optionalKey(Schema.Boolean),
  bypass_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  bypass_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  deletion_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  deletion_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  dismiss_stale_approvals: Schema.optionalKey(Schema.Boolean),
  enable_approvals_whitelist: Schema.optionalKey(Schema.Boolean),
  enable_bypass_allowlist: Schema.optionalKey(Schema.Boolean),
  enable_deletion: Schema.optionalKey(Schema.Boolean),
  enable_deletion_allowlist: Schema.optionalKey(Schema.Boolean),
  enable_force_push: Schema.optionalKey(Schema.Boolean),
  enable_force_push_allowlist: Schema.optionalKey(Schema.Boolean),
  enable_merge_whitelist: Schema.optionalKey(Schema.Boolean),
  enable_push: Schema.optionalKey(Schema.Boolean),
  enable_push_whitelist: Schema.optionalKey(Schema.Boolean),
  enable_status_check: Schema.optionalKey(Schema.Boolean),
  force_push_allowlist_deploy_keys: Schema.optionalKey(Schema.Boolean),
  force_push_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  force_push_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  ignore_stale_approvals: Schema.optionalKey(Schema.Boolean),
  merge_queue: Schema.optionalKey(BranchProtectionMergeQueueOptionSchema),
  merge_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  merge_whitelist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  priority: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  protected_file_patterns: Schema.optionalKey(Schema.String),
  push_whitelist_deploy_keys: Schema.optionalKey(Schema.Boolean),
  push_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
  push_whitelist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
  require_merge_queue: Schema.optionalKey(Schema.Boolean),
  require_signed_commits: Schema.optionalKey(Schema.Boolean),
  required_approvals: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status_check_contexts: Schema.optionalKey(Schema.Array(Schema.String)),
  unprotected_file_patterns: Schema.optionalKey(Schema.String),
}).annotate({ description: 'EditBranchProtectionOption options for editing a branch protection' })

export type EditBranchProtectionOption = Schema.Schema.Type<typeof EditBranchProtectionOptionSchema>

export const EditDeadlineOptionSchema = Schema.Struct({
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
    }),
  ),
}).annotate({ description: 'EditDeadlineOption options for editing a deadline' })

export type EditDeadlineOption = Schema.Schema.Type<typeof EditDeadlineOptionSchema>

export const EditGitHookOptionSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content is the new script content for the hook' }),
  ),
}).annotate({ description: 'EditGitHookOption options when modifying one Git hook' })

export type EditGitHookOption = Schema.Schema.Type<typeof EditGitHookOptionSchema>

export const EditHookOptionSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the webhook is active and will be triggered' }),
  ),
  authorization_header: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
    }),
  ),
  branch_filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
    }),
  ),
  config: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Configuration settings for the webhook',
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of events that trigger this webhook, omitted or empty keeps the current events',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Optional human-readable name' })),
}).annotate({ description: 'EditHookOption options when modify one hook' })

export type EditHookOption = Schema.Schema.Type<typeof EditHookOptionSchema>

export const EditIssueCommentOptionSchema = Schema.Struct({
  body: Schema.String.annotate({ description: 'Body is the updated comment text content' }),
}).annotate({ description: 'EditIssueCommentOption options for editing a comment' })

export type EditIssueCommentOption = Schema.Schema.Type<typeof EditIssueCommentOptionSchema>

export const EditIssueOptionSchema = Schema.Struct({
  assignee: Schema.optionalKey(
    Schema.String.annotate({ description: 'deprecated', jsonSchemaDeprecated: true }),
  ),
  assignees: Schema.optionalKey(Schema.Array(Schema.String)),
  body: Schema.optionalKey(Schema.String),
  content_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The current version of the issue content to detect conflicts during editing',
      }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
    }),
  ),
  milestone: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  projects: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'list of project ids to set (replaces existing projects)' }),
  ),
  ref: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  unset_due_date: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'EditIssueOption options for editing an issue' })

export type EditIssueOption = Schema.Schema.Type<typeof EditIssueOptionSchema>

export const EditLabelOptionSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['#00aabb'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description provides additional context about the label's purpose",
    }),
  ),
  exclusive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  is_archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the new display name for the label' }),
  ),
}).annotate({ description: 'EditLabelOption options for editing a label' })

export type EditLabelOption = Schema.Schema.Type<typeof EditLabelOptionSchema>

export const EditMilestoneOptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description provides updated details about the milestone',
    }),
  ),
  due_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
    }),
  ),
  state: Schema.optionalKey(
    StateTypeSchema.annotate({ description: 'State indicates the updated state of the milestone' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title is the updated title of the milestone' }),
  ),
}).annotate({ description: 'EditMilestoneOption options for editing a milestone' })

export type EditMilestoneOption = Schema.Schema.Type<typeof EditMilestoneOptionSchema>

export const EditOrgOptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the organization' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the organization; use empty string to clear',
    }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full display name of the organization' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'The location of the organization' }),
  ),
  repo_admin_change_team_access: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether repository administrators can change team access',
    }),
  ),
  visibility: Schema.optionalKey(
    VisibilityStringSchema.annotate({
      description: 'possible values are `public`, `limited` or `private`',
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: 'The website URL of the organization' }),
  ),
}).annotate({ description: 'EditOrgOption options for editing an organization' })

export type EditOrgOption = Schema.Schema.Type<typeof EditOrgOptionSchema>

export const EditProjectColumnOptionSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Column color in 6-digit hex format, e.g. #FF0000' }),
  ),
  sorting: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Position of the column within the project, between -128 and 127' }),
  ),
  title: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'EditProjectColumnOption represents options for editing a project column',
})

export type EditProjectColumnOption = Schema.Schema.Type<typeof EditProjectColumnOptionSchema>

export const EditProjectOptionSchema = Schema.Struct({
  card_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Card type: "text_only" or "images_and_text"' }),
  ),
  description: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(StateTypeSchema),
  title: Schema.optionalKey(Schema.String),
}).annotate({ description: 'EditProjectOption represents options for editing a project' })

export type EditProjectOption = Schema.Schema.Type<typeof EditProjectOptionSchema>

export const EditProjectWorkflowOptionSchema = Schema.Struct({
  actions: Schema.optionalKey(ProjectWorkflowActionsSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  filters: Schema.optionalKey(ProjectWorkflowFiltersSchema),
}).annotate({
  description:
    'EditProjectWorkflowOption options for editing a project workflow, omitted fields are left unchanged',
})

export type EditProjectWorkflowOption = Schema.Schema.Type<typeof EditProjectWorkflowOptionSchema>

export const EditPullRequestOptionSchema = Schema.Struct({
  allow_maintainer_edit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to allow maintainer edits' }),
  ),
  assignee: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new primary assignee username' }),
  ),
  assignees: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The new list of assignee usernames' }),
  ),
  base: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new base branch for the pull request' }),
  ),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new description body for the pull request' }),
  ),
  content_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The current version of the pull request content to detect conflicts during editing',
      }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({ description: 'The new list of label IDs for the pull request' }),
  ),
  milestone: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The new milestone ID for the pull request' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new state for the pull request' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new title for the pull request' }),
  ),
  unset_due_date: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to remove the current deadline' }),
  ),
}).annotate({ description: 'EditPullRequestOption options when modify pull request' })

export type EditPullRequestOption = Schema.Schema.Type<typeof EditPullRequestOptionSchema>

export const EditReactionOptionSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reaction content (e.g., emoji or reaction type)' }),
  ),
}).annotate({ description: 'EditReactionOption contain the reaction type' })

export type EditReactionOption = Schema.Schema.Type<typeof EditReactionOptionSchema>

export const EditReleaseOptionSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new release notes or description' }),
  ),
  draft: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to change the draft status' }),
  ),
  make_latest: Schema.optionalKey(
    MakeLatestSchema.annotate({
      description:
        '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new display title of the release' }),
  ),
  prerelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to change the prerelease status' }),
  ),
  tag_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new name of the git tag' }),
  ),
  target_commitish: Schema.optionalKey(
    Schema.String.annotate({ description: 'The new target commitish for the release' }),
  ),
}).annotate({ description: 'EditReleaseOption options when editing a release' })

export type EditReleaseOption = Schema.Schema.Type<typeof EditReleaseOptionSchema>

export const EditRepoOptionSchema = Schema.Struct({
  allow_fast_forward_only_merge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
    }),
  ),
  allow_manual_merge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
    }),
  ),
  allow_merge_commits: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
    }),
  ),
  allow_merge_update: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
    }),
  ),
  allow_rebase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
    }),
  ),
  allow_rebase_explicit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
    }),
  ),
  allow_rebase_update: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
    }),
  ),
  allow_squash_merge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'set to `true` to archive this repository.' }),
  ),
  autodetect_manual_merge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
    }),
  ),
  default_allow_maintainer_edit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'set to `true` to allow edits from maintainers by default',
    }),
  ),
  default_branch: Schema.optionalKey(
    Schema.String.annotate({ description: 'sets the default branch for this repository.' }),
  ),
  default_delete_branch_after_merge: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'set to `true` to delete pr branch after merge by default',
    }),
  ),
  default_merge_style: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
    }),
  ),
  default_update_style: Schema.optionalKey(
    Schema.String.annotate({
      description: 'set to an update style to be used by this repository: "merge" or "rebase".',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'a short description of the repository.' }),
  ),
  enable_prune: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'enable prune - remove obsolete remote-tracking references when mirroring',
    }),
  ),
  external_tracker: Schema.optionalKey(ExternalTrackerSchema),
  external_wiki: Schema.optionalKey(ExternalWikiSchema),
  has_actions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'either `true` to enable actions unit, or `false` to disable them.',
    }),
  ),
  has_code: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'either `true` to enable code for this repository or `false` to disable it.',
    }),
  ),
  has_issues: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'either `true` to enable issues for this repository or `false` to disable them.',
    }),
  ),
  has_packages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'either `true` to enable packages unit, or `false` to disable them.',
    }),
  ),
  has_projects: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'either `true` to enable project unit, or `false` to disable them.',
    }),
  ),
  has_pull_requests: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'either `true` to allow pull requests, or `false` to prevent pull request.',
    }),
  ),
  has_releases: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'either `true` to enable releases unit, or `false` to disable them.',
    }),
  ),
  has_wiki: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'either `true` to enable the wiki for this repository or `false` to disable it.',
    }),
  ),
  ignore_whitespace_conflicts: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
    }),
  ),
  internal_tracker: Schema.optionalKey(InternalTrackerSchema),
  mirror_interval: Schema.optionalKey(
    Schema.String.annotate({
      description: 'set to a string like `8h30m0s` to set the mirror interval time',
    }),
  ),
  mirror_password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'authentication password for the remote repository (mirrors)',
    }),
  ),
  mirror_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'authentication token for the remote repository (mirrors)',
    }),
  ),
  mirror_username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'authentication username for the remote repository (mirrors)',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name of the repository' })),
  private: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
    }),
  ),
  projects_mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
    }),
  ),
  pull_requests_creation_restriction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
    }),
  ),
  squash_merge_commit_message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
    }),
  ),
  template: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'either `true` to make this repository a template or `false` to make it a normal repository',
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: 'a URL with more information about the repository.' }),
  ),
}).annotate({ description: "EditRepoOption options when editing a repository's properties" })

export type EditRepoOption = Schema.Schema.Type<typeof EditRepoOptionSchema>

export const EditTagProtectionOptionSchema = Schema.Struct({
  name_pattern: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pattern to match tag names for protection' }),
  ),
  whitelist_teams: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of team names allowed to create/delete protected tags',
    }),
  ),
  whitelist_usernames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of usernames allowed to create/delete protected tags',
    }),
  ),
}).annotate({ description: 'EditTagProtectionOption options for editing a tag protection' })

export type EditTagProtectionOption = Schema.Schema.Type<typeof EditTagProtectionOptionSchema>

export const EditTeamOptionSchema = Schema.Struct({
  can_create_org_repo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the team can create repositories in the organization',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the team' }),
  ),
  includes_all_repositories: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the team has access to all repositories in the organization',
    }),
  ),
  name: Schema.String,
  permission: Schema.optionalKey(
    RepoWritePermissionSchema.annotate({
      description: 'All units have this permission (read/write/admin)',
    }),
  ),
  units: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
      jsonSchemaExamples: [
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
      jsonSchemaDeprecated: true,
    }),
  ),
  units_map: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      jsonSchemaExamples: [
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
  visibility: Schema.optionalKey(
    TeamVisibilitySchema.annotate({
      description:
        'Team visibility within the organization. When omitted, visibility is\nleft unchanged.',
    }),
  ),
}).annotate({ description: 'EditTeamOption options for editing a team' })

export type EditTeamOption = Schema.Schema.Type<typeof EditTeamOptionSchema>

export const EditUserOptionSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user account is active' }),
  ),
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user has administrator privileges' }),
  ),
  allow_create_organization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can create organizations' }),
  ),
  allow_git_hook: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can use Git hooks' }),
  ),
  allow_import_local: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can import local repositories' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's personal description or bio" }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The email address of the user' }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full display name of the user' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's location or address" }),
  ),
  login_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'identifier of the user, provided by the external authenticator (if configured)',
    }),
  ),
  max_repo_creation: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Maximum number of repositories the user can create' }),
  ),
  must_change_password: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user must change password on next login' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The plain text password for the user' }),
  ),
  prohibit_login: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user is prohibited from logging in' }),
  ),
  restricted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user has restricted access privileges' }),
  ),
  source_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The authentication source ID to associate with the user' }),
  type: Schema.optionalKey(UserTypeStringSchema.annotate({ description: 'The user type' })),
  visibility: Schema.optionalKey(
    VisibilityStringSchema.annotate({
      description: 'User visibility level: public, limited, or private',
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's personal website URL" }),
  ),
}).annotate({ description: 'EditUserOption edit user options' })

export type EditUserOption = Schema.Schema.Type<typeof EditUserOptionSchema>

export const EmailSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The email address' }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this is the primary email address' }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the user who owns this email' }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'username of the user' })),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the email address has been verified' }),
  ),
}).annotate({ description: 'Email an email address belonging to a user' })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const FileCommitResponseSchema = Schema.Struct({
  author: Schema.optionalKey(CommitUserSchema),
  committer: Schema.optionalKey(CommitUserSchema),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Created is the time when the commit was created' }),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'HTMLURL is the web URL for viewing this commit',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message is the commit message' }),
  ),
  parents: Schema.optionalKey(
    Schema.Array(CommitMetaSchema).annotate({
      description: 'Parents contains parent commit metadata',
    }),
  ),
  sha: Schema.optionalKey(Schema.String.annotate({ description: 'SHA is the commit SHA hash' })),
  tree: Schema.optionalKey(CommitMetaSchema),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for the commit',
    }),
  ),
})

export type FileCommitResponse = Schema.Schema.Type<typeof FileCommitResponseSchema>

export const FileDeleteResponseSchema = Schema.Struct({
  commit: Schema.optionalKey(FileCommitResponseSchema),
  content: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Content is always null for delete operations' }),
  ),
  verification: Schema.optionalKey(PayloadCommitVerificationSchema),
}).annotate({
  description: "FileDeleteResponse contains information about a repo's file that was deleted",
})

export type FileDeleteResponse = Schema.Schema.Type<typeof FileDeleteResponseSchema>

export const FileResponseSchema = Schema.Struct({
  commit: Schema.optionalKey(FileCommitResponseSchema),
  content: Schema.optionalKey(ContentsResponseSchema),
  verification: Schema.optionalKey(PayloadCommitVerificationSchema),
}).annotate({ description: "FileResponse contains information about a repo's file" })

export type FileResponse = Schema.Schema.Type<typeof FileResponseSchema>

export const FilesResponseSchema = Schema.Struct({
  commit: Schema.optionalKey(FileCommitResponseSchema),
  files: Schema.optionalKey(
    Schema.Array(ContentsResponseSchema).annotate({
      description: 'Files contains the list of file contents and metadata',
    }),
  ),
  verification: Schema.optionalKey(PayloadCommitVerificationSchema),
}).annotate({ description: 'FilesResponse contains information about multiple files from a repo' })

export type FilesResponse = Schema.Schema.Type<typeof FilesResponseSchema>

export const GPGKeyEmailSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address associated with the GPG key' }),
  ),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the email address has been verified' }),
  ),
}).annotate({ description: 'GPGKeyEmail an email attached to a GPGKey' })

export type GPGKeyEmail = Schema.Schema.Type<typeof GPGKeyEmailSchema>

type GPGKeyType = {
  can_certify?: boolean
  can_encrypt_comms?: boolean
  can_encrypt_storage?: boolean
  can_sign?: boolean
  created_at?: string
  emails?: readonly Schema.Schema.Type<typeof GPGKeyEmailSchema>[]
  expires_at?: string
  id?: number
  key_id?: string
  primary_key_id?: string
  public_key?: string
  subkeys?: readonly GPGKeyType[]
  verified?: boolean
}

export const GPGKeySchema: Schema.Codec<GPGKeyType, unknown> = Schema.Struct({
  can_certify: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the key can be used for certification' }),
  ),
  can_encrypt_comms: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the key can be used for encrypting communications',
    }),
  ),
  can_encrypt_storage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the key can be used for encrypting storage' }),
  ),
  can_sign: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the key can be used for signing' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the GPG key was created' }),
  ),
  emails: Schema.optionalKey(
    Schema.Array(GPGKeyEmailSchema).annotate({
      description: 'List of email addresses associated with this GPG key',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the GPG key expires' }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the GPG key' }),
  ),
  key_id: Schema.optionalKey(Schema.String.annotate({ description: 'The key ID of the GPG key' })),
  primary_key_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary key ID of the GPG key' }),
  ),
  public_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'The public key content in armored format' }),
  ),
  subkeys: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => GPGKeySchema)).annotate({
      description: 'List of subkeys of this GPG key',
    }),
  ),
  verified: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the GPG key has been verified' }),
  ),
}).annotate({ description: 'GPGKey a user GPG key to sign commit and tag in repository' })

export type GPGKey = Schema.Schema.Type<typeof GPGKeySchema>

export const GeneralAPISettingsSchema = Schema.Struct({
  default_git_trees_per_page: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'DefaultGitTreesPerPage is the default number of Git tree items per page',
      }),
  ),
  default_max_blob_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'DefaultMaxBlobSize is the default maximum blob size for API responses',
      }),
  ),
  default_max_response_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'DefaultMaxResponseSize is the default maximum response size' }),
  ),
  default_paging_num: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'DefaultPagingNum is the default number of items per page' }),
  ),
  max_response_items: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'MaxResponseItems is the maximum number of items returned in API responses',
      }),
  ),
}).annotate({ description: 'GeneralAPISettings contains global api settings exposed by it' })

export type GeneralAPISettings = Schema.Schema.Type<typeof GeneralAPISettingsSchema>

export const GeneralAttachmentSettingsSchema = Schema.Struct({
  allowed_types: Schema.optionalKey(
    Schema.String.annotate({
      description: 'AllowedTypes contains the allowed file types for attachments',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enabled indicates if file attachments are enabled' }),
  ),
  max_files: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'MaxFiles is the maximum number of files per attachment' }),
  ),
  max_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'MaxSize is the maximum size for individual attachments' }),
  ),
}).annotate({
  description: 'GeneralAttachmentSettings contains global Attachment settings exposed by API',
})

export type GeneralAttachmentSettings = Schema.Schema.Type<typeof GeneralAttachmentSettingsSchema>

export const GeneralRepoSettingsSchema = Schema.Struct({
  http_git_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'HTTPGitDisabled indicates if HTTP Git operations are disabled',
    }),
  ),
  lfs_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'LFSDisabled indicates if Git LFS support is disabled',
    }),
  ),
  migrations_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'MigrationsDisabled indicates if repository migrations are disabled',
    }),
  ),
  mirrors_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'MirrorsDisabled indicates if repository mirroring is disabled',
    }),
  ),
  stars_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'StarsDisabled indicates if repository starring is disabled',
    }),
  ),
  time_tracking_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'TimeTrackingDisabled indicates if time tracking is disabled',
    }),
  ),
}).annotate({
  description: 'GeneralRepoSettings contains global repository settings exposed by API',
})

export type GeneralRepoSettings = Schema.Schema.Type<typeof GeneralRepoSettingsSchema>

export const GeneralUISettingsSchema = Schema.Struct({
  allowed_reactions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'AllowedReactions contains the list of allowed emoji reactions',
    }),
  ),
  custom_emojis: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'CustomEmojis contains the list of custom emojis',
    }),
  ),
  default_theme: Schema.optionalKey(
    Schema.String.annotate({ description: 'DefaultTheme is the default UI theme' }),
  ),
}).annotate({ description: 'GeneralUISettings contains global ui settings exposed by API' })

export type GeneralUISettings = Schema.Schema.Type<typeof GeneralUISettingsSchema>

export const GenerateRepoOptionSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'include avatar of the template repo' }),
  ),
  default_branch: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default branch of the new repository' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the repository to create' }),
  ),
  git_content: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'include git content of default branch in template repo',
    }),
  ),
  git_hooks: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'include git hooks in template repo' }),
  ),
  labels: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'include labels in template repo' }),
  ),
  name: Schema.String,
  owner: Schema.String.annotate({
    description:
      "the organization's name or individual user's name who will own the new repository",
  }),
  private: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the repository is private' }),
  ),
  protected_branch: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'include protected branches in template repo' }),
  ),
  topics: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'include topics in template repo' }),
  ),
  webhooks: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'include webhooks in template repo' }),
  ),
}).annotate({
  description: 'GenerateRepoOption options when creating a repository using a template',
})

export type GenerateRepoOption = Schema.Schema.Type<typeof GenerateRepoOptionSchema>

export const GetFilesOptionsSchema = Schema.Struct({
  files: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Files is the list of file paths to retrieve',
    }),
  ),
}).annotate({
  description: 'GetFilesOptions options for retrieving metadate and content of multiple files',
})

export type GetFilesOptions = Schema.Schema.Type<typeof GetFilesOptionsSchema>

export const GitBlobResponseSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content of the git blob (may be base64 encoded)' }),
  ),
  encoding: Schema.optionalKey(
    Schema.String.annotate({ description: 'The encoding used for the content (e.g., "base64")' }),
  ),
  lfs_oid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The LFS object ID if this blob is stored in LFS' }),
  ),
  lfs_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The size of the LFS object if this blob is stored in LFS' }),
  ),
  sha: Schema.optionalKey(Schema.String.annotate({ description: 'The SHA hash of the git blob' })),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The size of the git blob in bytes' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to access this git blob',
    }),
  ),
}).annotate({ description: 'GitBlobResponse represents a git blob' })

export type GitBlobResponse = Schema.Schema.Type<typeof GitBlobResponseSchema>

export const GitEntrySchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mode is the file mode (permissions)' }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Path is the file or directory path' }),
  ),
  sha: Schema.optionalKey(Schema.String.annotate({ description: 'SHA is the Git object SHA' })),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Size is the file size in bytes' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type indicates if this is a file, directory, or symlink',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for this tree entry',
    }),
  ),
}).annotate({ description: 'GitEntry represents a git tree' })

export type GitEntry = Schema.Schema.Type<typeof GitEntrySchema>

export const GitHookSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content contains the script content of the hook' }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'IsActive indicates if the hook is active' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the name of the Git hook' }),
  ),
}).annotate({ description: 'GitHook represents a Git repository hook' })

export type GitHook = Schema.Schema.Type<typeof GitHookSchema>

export const GitObjectSchema = Schema.Struct({
  sha: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA hash of the Git object' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the Git object (e.g., commit, tag, tree, blob)',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to access this Git object',
    }),
  ),
})

export type GitObject = Schema.Schema.Type<typeof GitObjectSchema>

export const GitTreeResponseSchema = Schema.Struct({
  page: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Page is the current page number for pagination' }),
  ),
  sha: Schema.optionalKey(Schema.String.annotate({ description: 'SHA is the tree object SHA' })),
  total_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'TotalCount is the total number of entries in the tree' }),
  ),
  tree: Schema.optionalKey(
    Schema.Array(GitEntrySchema).annotate({
      description: 'Entries contains the tree entries (files and directories)',
    }),
  ),
  truncated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Truncated indicates if the response was truncated due to size',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for this tree',
    }),
  ),
}).annotate({ description: 'GitTreeResponse returns a git tree' })

export type GitTreeResponse = Schema.Schema.Type<typeof GitTreeResponseSchema>

export const GitignoreTemplateInfoSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the name of the gitignore template' }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Source contains the content of the gitignore template',
    }),
  ),
}).annotate({ description: 'GitignoreTemplateInfo name and text of a gitignore template' })

export type GitignoreTemplateInfo = Schema.Schema.Type<typeof GitignoreTemplateInfoSchema>

export const HookSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the webhook is active and will be triggered' }),
  ),
  authorization_header: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authorization header to include in webhook requests' }),
  ),
  branch_filter: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Branch filter pattern to determine which branches trigger the webhook',
    }),
  ),
  config: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Configuration settings for the webhook',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the webhook was created' }),
  ),
  events: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of events that trigger this webhook',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the webhook' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional human-readable name for the webhook' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the webhook (e.g., gitea, slack, discord)',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the webhook was last updated' }),
  ),
}).annotate({ description: 'Hook a hook is a web hook when one repository changed' })

export type Hook = Schema.Schema.Type<typeof HookSchema>

export const HookDeliveryRequestSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The body sent with the delivery' }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The headers sent with the delivery',
    }),
  ),
  http_method: Schema.optionalKey(
    Schema.String.annotate({ description: 'The HTTP method used for the delivery' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL the delivery was sent to',
    }),
  ),
}).annotate({
  description: 'HookDeliveryRequest represents the request information of a webhook delivery',
})

export type HookDeliveryRequest = Schema.Schema.Type<typeof HookDeliveryRequestSchema>

export const HookDeliveryResponseSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The body received in the response' }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The headers received in the response',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The HTTP status code of the response' }),
  ),
}).annotate({
  description: 'HookDeliveryResponse represents the response information of a webhook delivery',
})

export type HookDeliveryResponse = Schema.Schema.Type<typeof HookDeliveryResponseSchema>

export const HookDeliverySchema = Schema.Struct({
  delivered_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the delivery was sent' }),
  ),
  event_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The event type that triggered this delivery' }),
  ),
  is_delivered: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the delivery has been sent' }),
  ),
  is_succeeded: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the delivery was successful (2xx response)' }),
  ),
  request: Schema.optionalKey(HookDeliveryRequestSchema),
  response: Schema.optionalKey(HookDeliveryResponseSchema),
  uuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the delivery' }),
  ),
}).annotate({ description: 'HookDelivery represents a single delivery attempt for a webhook' })

export type HookDelivery = Schema.Schema.Type<typeof HookDeliverySchema>

export const LabelSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['00aabb'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description provides additional context about the label's purpose",
    }),
  ),
  exclusive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the label' }),
  ),
  is_archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the display name of the label' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API endpoint for accessing this label',
    }),
  ),
}).annotate({ description: 'Label a label to an issue or a pr' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const MilestoneSchema = Schema.Struct({
  closed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  closed_issues: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ClosedIssues is the number of closed issues in this milestone' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description provides details about the milestone' }),
  ),
  due_on: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the milestone' }),
  ),
  open_issues: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'OpenIssues is the number of open issues in this milestone' }),
  ),
  state: Schema.optionalKey(
    StateTypeSchema.annotate({ description: 'State indicates if the milestone is open or closed' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title is the title of the milestone' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'Milestone is a collection of issues on one repository' })

export type Milestone = Schema.Schema.Type<typeof MilestoneSchema>

export const ProjectSchema = Schema.Struct({
  card_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Card type: "text_only" or "images_and_text"' }),
  ),
  closed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  creator: Schema.optionalKey(UserSchema),
  creator_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Deprecated: use Creator instead', jsonSchemaDeprecated: true }),
  ),
  description: Schema.optionalKey(Schema.String),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  is_closed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Deprecated: use State instead',
      jsonSchemaDeprecated: true,
    }),
  ),
  num_closed_issues: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  num_issues: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  num_open_issues: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  owner_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  repo_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  state: Schema.optionalKey(StateTypeSchema),
  template_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Template type: "none", "basic_kanban" or "bug_triage"',
    }),
  ),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Project type: "individual", "repository" or "organization"',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'null only for legacy rows that carry no update timestamp' }),
  ),
}).annotate({
  description: 'Projects track issues and pull requests, standalone note cards are not supported.',
})

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const PullRequestMetaSchema = Schema.Struct({
  draft: Schema.optionalKey(Schema.Boolean),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  merged: Schema.optionalKey(Schema.Boolean),
  merged_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'PullRequestMeta PR info if an issue is a PR' })

export type PullRequestMeta = Schema.Schema.Type<typeof PullRequestMetaSchema>

export const RepositoryMetaSchema = Schema.Struct({
  full_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(Schema.String),
}).annotate({ description: 'RepositoryMeta basic repository information' })

export type RepositoryMeta = Schema.Schema.Type<typeof RepositoryMetaSchema>

export const IssueSchema = Schema.Struct({
  assets: Schema.optionalKey(Schema.Array(AttachmentSchema)),
  assignee: Schema.optionalKey(UserSchema),
  assignees: Schema.optionalKey(Schema.Array(UserSchema)),
  body: Schema.optionalKey(Schema.String),
  closed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  comments: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  content_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The version of the issue content for optimistic locking' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  is_locked: Schema.optionalKey(Schema.Boolean),
  labels: Schema.optionalKey(Schema.Array(LabelSchema)),
  milestone: Schema.optionalKey(MilestoneSchema),
  number: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  pin_order: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  projects: Schema.optionalKey(Schema.Array(ProjectSchema)),
  pull_request: Schema.optionalKey(PullRequestMetaSchema),
  ref: Schema.optionalKey(Schema.String),
  repository: Schema.optionalKey(RepositoryMetaSchema),
  state: Schema.optionalKey(StateTypeSchema),
  time_estimate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  title: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Issue represents an issue in a repository' })

export type Issue = Schema.Schema.Type<typeof IssueSchema>

export const IssueAssigneesOptionSchema = Schema.Struct({
  assignees: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ description: 'IssueAssigneesOption options for adding/removing issue assignees' })

export type IssueAssigneesOption = Schema.Schema.Type<typeof IssueAssigneesOptionSchema>

export const IssueConfigContactLinkSchema = Schema.Struct({
  about: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type IssueConfigContactLink = Schema.Schema.Type<typeof IssueConfigContactLinkSchema>

export const IssueConfigSchema = Schema.Struct({
  blank_issues_enabled: Schema.optionalKey(Schema.Boolean),
  contact_links: Schema.optionalKey(Schema.Array(IssueConfigContactLinkSchema)),
})

export type IssueConfig = Schema.Schema.Type<typeof IssueConfigSchema>

export const IssueConfigValidationSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  valid: Schema.optionalKey(Schema.Boolean),
})

export type IssueConfigValidation = Schema.Schema.Type<typeof IssueConfigValidationSchema>

export const IssueDeadlineSchema = Schema.Struct({
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'IssueDeadline represents an issue deadline' })

export type IssueDeadline = Schema.Schema.Type<typeof IssueDeadlineSchema>

export const IssueFormFieldSchema = Schema.Struct({
  attributes: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals(['markdown', 'textarea', 'input', 'dropdown', 'checkboxes']),
  ),
  validations: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  visible: Schema.optionalKey(Schema.Array(Schema.Literals(['form', 'content']))),
}).annotate({ description: 'IssueFormField represents a form field' })

export type IssueFormField = Schema.Schema.Type<typeof IssueFormFieldSchema>

export const IssueLabelsOptionSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
    }),
  ),
}).annotate({ description: 'IssueLabelsOption a collection of labels' })

export type IssueLabelsOption = Schema.Schema.Type<typeof IssueLabelsOptionSchema>

export const IssueMetaSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  owner: Schema.optionalKey(Schema.String.annotate({ description: "owner of the issue's repo" })),
  repo: Schema.optionalKey(Schema.String),
}).annotate({ description: 'IssueMeta basic issue information' })

export type IssueMeta = Schema.Schema.Type<typeof IssueMetaSchema>

export const IssueTemplateStringSliceSchema = Schema.Array(Schema.String)

export type IssueTemplateStringSlice = Schema.Schema.Type<typeof IssueTemplateStringSliceSchema>

export const IssueTemplateSchema = Schema.Struct({
  about: Schema.optionalKey(Schema.String),
  assignees: Schema.optionalKey(IssueTemplateStringSliceSchema),
  body: Schema.optionalKey(Schema.Array(IssueFormFieldSchema)),
  content: Schema.optionalKey(Schema.String),
  file_name: Schema.optionalKey(Schema.String),
  labels: Schema.optionalKey(IssueTemplateStringSliceSchema),
  name: Schema.optionalKey(Schema.String),
  ref: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
}).annotate({ description: 'IssueTemplate represents an issue template for a repository' })

export type IssueTemplate = Schema.Schema.Type<typeof IssueTemplateSchema>

export const LabelTemplateSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['00aabb'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Description provides additional context about the label template's purpose",
    }),
  ),
  exclusive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the display name of the label template' }),
  ),
}).annotate({ description: 'LabelTemplate info of a Label template' })

export type LabelTemplate = Schema.Schema.Type<typeof LabelTemplateSchema>

export const LicenseTemplateInfoSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body contains the full text of the license' }),
  ),
  implementation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Implementation contains license implementation details',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Key is the unique identifier for the license template',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the display name of the license' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the reference URL for the license',
    }),
  ),
}).annotate({ description: 'LicensesInfo contains information about a License' })

export type LicenseTemplateInfo = Schema.Schema.Type<typeof LicenseTemplateInfoSchema>

export const LicensesTemplateListEntrySchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Key is the unique identifier for the license template',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name is the display name of the license' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the reference URL for the license',
    }),
  ),
}).annotate({ description: 'LicensesListEntry is used for the API' })

export type LicensesTemplateListEntry = Schema.Schema.Type<typeof LicensesTemplateListEntrySchema>

export const LockIssueOptionSchema = Schema.Struct({
  lock_reason: Schema.optionalKey(Schema.String),
}).annotate({ description: 'LockIssueOption options to lock an issue' })

export type LockIssueOption = Schema.Schema.Type<typeof LockIssueOptionSchema>

export const MarkdownOptionSchema = Schema.Struct({
  Context: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
    }),
  ),
  Mode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mode to render (markdown, comment, wiki, file)' }),
  ),
  Text: Schema.optionalKey(Schema.String.annotate({ description: 'Text markdown to render' })),
  Wiki: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is it a wiki page? (use mode=wiki instead)' }),
  ),
}).annotate({ description: 'MarkdownOption markdown options' })

export type MarkdownOption = Schema.Schema.Type<typeof MarkdownOptionSchema>

export const MarkupOptionSchema = Schema.Struct({
  Context: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
    }),
  ),
  FilePath: Schema.optionalKey(
    Schema.String.annotate({ description: 'File path for detecting extension in file mode' }),
  ),
  Mode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mode to render (markdown, comment, wiki, file)' }),
  ),
  Text: Schema.optionalKey(Schema.String.annotate({ description: 'Text markup to render' })),
  Wiki: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is it a wiki page? (use mode=wiki instead)' }),
  ),
}).annotate({ description: 'MarkupOption markup options' })

export type MarkupOption = Schema.Schema.Type<typeof MarkupOptionSchema>

export const MergePullRequestOptionSchema = Schema.Struct({
  delete_branch_after_merge: Schema.optionalKey(Schema.Boolean),
  do: Schema.Literals([
    'merge',
    'rebase',
    'rebase-merge',
    'squash',
    'fast-forward-only',
    'manually-merged',
  ]),
  force_merge: Schema.optionalKey(Schema.Boolean),
  head_commit_id: Schema.optionalKey(Schema.String),
  merge_commit_id: Schema.optionalKey(Schema.String),
  merge_message_field: Schema.optionalKey(Schema.String),
  merge_title_field: Schema.optionalKey(Schema.String),
  merge_when_checks_succeed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
    }),
  ),
}).annotate({ description: 'MergePullRequestForm form for merging Pull Request' })

export type MergePullRequestOption = Schema.Schema.Type<typeof MergePullRequestOptionSchema>

export const MergeQueueEntrySchema = Schema.Struct({
  base_branch: Schema.optionalKey(
    Schema.String.annotate({ description: 'Branch the pull request merges into' }),
  ),
  enqueued_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  enqueuer: Schema.optionalKey(UserSchema),
  head_sha: Schema.optionalKey(
    Schema.String.annotate({ description: 'Head commit of the pull request when it was added' }),
  ),
  jump: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the pull request jumped to the front of the queue',
    }),
  ),
  merge_group_head_ref: Schema.optionalKey(
    Schema.String.annotate({ description: 'Ref of the queue commit, empty until it is built' }),
  ),
  merge_group_head_sha: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Queue commit testing the pull request, empty until it is built',
    }),
  ),
  position: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Position in the queue, starting at 1' }),
  ),
  pull_request_index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Index of the pull request' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['queued', 'awaiting_checks', 'mergeable', 'unmergeable']).annotate({
      description: 'queued, awaiting_checks, mergeable or unmergeable',
    }),
  ),
}).annotate({ description: 'MergeQueueEntry is a pull request waiting in a merge queue' })

export type MergeQueueEntry = Schema.Schema.Type<typeof MergeQueueEntrySchema>

export const MergeUpstreamRequestSchema = Schema.Struct({
  branch: Schema.optionalKey(Schema.String),
  ff_only: Schema.optionalKey(Schema.Boolean),
})

export type MergeUpstreamRequest = Schema.Schema.Type<typeof MergeUpstreamRequestSchema>

export const MergeUpstreamResponseSchema = Schema.Struct({
  merge_type: Schema.optionalKey(Schema.String),
})

export type MergeUpstreamResponse = Schema.Schema.Type<typeof MergeUpstreamResponseSchema>

export const MigrateRepoOptionsSchema = Schema.Struct({
  auth_password: Schema.optionalKey(Schema.String),
  auth_token: Schema.optionalKey(Schema.String),
  auth_username: Schema.optionalKey(Schema.String),
  aws_access_key_id: Schema.optionalKey(Schema.String),
  aws_secret_access_key: Schema.optionalKey(Schema.String),
  clone_addr: Schema.String,
  description: Schema.optionalKey(Schema.String),
  issues: Schema.optionalKey(Schema.Boolean),
  labels: Schema.optionalKey(Schema.Boolean),
  lfs: Schema.optionalKey(Schema.Boolean),
  lfs_endpoint: Schema.optionalKey(Schema.String),
  milestones: Schema.optionalKey(Schema.Boolean),
  mirror: Schema.optionalKey(Schema.Boolean),
  mirror_interval: Schema.optionalKey(Schema.String),
  private: Schema.optionalKey(Schema.Boolean),
  pull_requests: Schema.optionalKey(Schema.Boolean),
  releases: Schema.optionalKey(Schema.Boolean),
  repo_name: Schema.String,
  repo_owner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "the organization's name or individual user's name who will own the migrated repository",
    }),
  ),
  service: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  uid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'deprecated (only for backwards compatibility, use repo_owner instead)',
        jsonSchemaDeprecated: true,
      }),
  ),
  wiki: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    "MigrateRepoOptions options for migrating repository's\nthis is used to interact with api v1",
})

export type MigrateRepoOptions = Schema.Schema.Type<typeof MigrateRepoOptionsSchema>

export const MoveProjectColumnsOptionSchema = Schema.Struct({
  column_ids: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({ description: 'Every column ID of the project, in the desired left-to-right order' }),
}).annotate({
  description: "MoveProjectColumnsOption represents options for reordering a project's columns",
})

export type MoveProjectColumnsOption = Schema.Schema.Type<typeof MoveProjectColumnsOptionSchema>

export const MoveProjectIssueOptionSchema = Schema.Struct({
  column_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Target column to move the issue into' }),
  sorting: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
      }),
  ),
}).annotate({
  description: 'MoveProjectIssueOption represents options for moving an issue between columns',
})

export type MoveProjectIssueOption = Schema.Schema.Type<typeof MoveProjectIssueOptionSchema>

export const NewIssuePinsAllowedSchema = Schema.Struct({
  issues: Schema.optionalKey(Schema.Boolean),
  pull_requests: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    'NewIssuePinsAllowed represents an API response that says if new Issue Pins are allowed',
})

export type NewIssuePinsAllowed = Schema.Schema.Type<typeof NewIssuePinsAllowedSchema>

export const NoteSchema = Schema.Struct({
  commit: Schema.optionalKey(CommitSchema),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content message of the git note' }),
  ),
}).annotate({ description: 'Note contains information related to a git note' })

export type Note = Schema.Schema.Type<typeof NoteSchema>

export const NotificationCountSchema = Schema.Struct({
  new: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'New is the number of unread notifications' }),
  ),
}).annotate({ description: 'NotificationCount number of unread notifications' })

export type NotificationCount = Schema.Schema.Type<typeof NotificationCountSchema>

export const NotificationSubjectSchema = Schema.Struct({
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'HTMLURL is the web URL for the notification subject',
    }),
  ),
  latest_comment_html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'LatestCommentHTMLURL is the web URL for the latest comment',
    }),
  ),
  latest_comment_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'LatestCommentURL is the API URL for the latest comment',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['open', 'closed', 'merged']).annotate({
      description: 'State indicates the current state of the notification subject',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title is the title of the notification subject' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['Issue', 'Pull', 'Commit', 'Repository']).annotate({
      description: 'Type indicates the type of the notification subject',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for the notification subject',
    }),
  ),
}).annotate({
  description: 'NotificationSubject contains the notification subject (Issue/Pull/Commit)',
})

export type NotificationSubject = Schema.Schema.Type<typeof NotificationSubjectSchema>

export const NotificationThreadSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the notification thread' }),
  ),
  pinned: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Pinned indicates if the notification is pinned' }),
  ),
  repository: Schema.optionalKey(RepositorySchema),
  subject: Schema.optionalKey(NotificationSubjectSchema),
  unread: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Unread indicates if the notification has been read' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UpdatedAt is the time when the notification was last updated' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for this notification thread',
    }),
  ),
}).annotate({ description: 'NotificationThread expose Notification on API' })

export type NotificationThread = Schema.Schema.Type<typeof NotificationThreadSchema>

export const OAuth2ApplicationSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The client ID of the OAuth2 application' }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'The client secret of the OAuth2 application' }),
  ),
  confidential_client: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the client is confidential' }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the application was created' }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the OAuth2 application' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the OAuth2 application' }),
  ),
  redirect_uris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of allowed redirect URIs' }),
  ),
  skip_secondary_authorization: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to skip secondary authorization' }),
  ),
})

export type OAuth2Application = Schema.Schema.Type<typeof OAuth2ApplicationSchema>

export const OrganizationPermissionsSchema = Schema.Struct({
  can_create_repository: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the user can create repositories in the organization',
    }),
  ),
  can_read: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can read the organization' }),
  ),
  can_write: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user can write to the organization' }),
  ),
  is_admin: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user is an admin of the organization' }),
  ),
  is_owner: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the user is an owner of the organization' }),
  ),
}).annotate({
  description: 'OrganizationPermissions list different users permissions on an organization',
})

export type OrganizationPermissions = Schema.Schema.Type<typeof OrganizationPermissionsSchema>

export const PRBranchInfoSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the branch' }),
  ),
  ref: Schema.optionalKey(
    Schema.String.annotate({ description: 'The git reference of the branch' }),
  ),
  repo: Schema.optionalKey(RepositorySchema),
  repo_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the repository' }),
  ),
  sha: Schema.optionalKey(
    Schema.String.annotate({ description: 'The commit SHA of the branch head' }),
  ),
}).annotate({ description: 'PRBranchInfo information about a branch' })

export type PRBranchInfo = Schema.Schema.Type<typeof PRBranchInfoSchema>

export const PackageSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the package was created' }),
  ),
  creator: Schema.optionalKey(UserSchema),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The HTML URL to view the package',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the package' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the package' })),
  owner: Schema.optionalKey(UserSchema),
  repository: Schema.optionalKey(RepositorySchema),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the package (e.g., npm, maven, docker)' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the package' }),
  ),
}).annotate({ description: 'Package represents a package' })

export type Package = Schema.Schema.Type<typeof PackageSchema>

export const PackageFileSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the package file' }),
  ),
  md5: Schema.optionalKey(
    Schema.String.annotate({ description: 'The MD5 hash of the package file' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the package file' })),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The type specific properties locating the package file, e.g. the distribution and component of a Debian package',
    }),
  ),
  sha1: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA1 hash of the package file' }),
  ),
  sha256: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA256 hash of the package file' }),
  ),
  sha512: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA512 hash of the package file' }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The size of the package file in bytes' }),
  ),
}).annotate({ description: 'PackageFile represents a package file' })

export type PackageFile = Schema.Schema.Type<typeof PackageFileSchema>

export const ProjectColumnSchema = Schema.Struct({
  color: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  creator: Schema.optionalKey(UserSchema),
  default: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sorting: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  title: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'null only for legacy rows that carry no update timestamp' }),
  ),
}).annotate({ description: 'ProjectColumn represents a project column (board)' })

export type ProjectColumn = Schema.Schema.Type<typeof ProjectColumnSchema>

export const ProjectWorkflowSchema = Schema.Struct({
  actions: Schema.optionalKey(ProjectWorkflowActionsSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  event: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'one of item_added_to_project, item_removed_from_project, item_reopened, item_closed, item_column_changed,\ncode_changes_requested, code_review_approved, pull_request_merged',
    }),
  ),
  filters: Schema.optionalKey(ProjectWorkflowFiltersSchema),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ description: 'ProjectWorkflow represents a project workflow' })

export type ProjectWorkflow = Schema.Schema.Type<typeof ProjectWorkflowSchema>

export const PublicKeySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Created is the time when the key was added' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: "Fingerprint is the key's fingerprint" }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the public key' }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Key contains the actual SSH public key content' }),
  ),
  key_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'KeyType indicates the type of the SSH key' }),
  ),
  last_used_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Updated is the time when the key was last used' }),
  ),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'ReadOnly indicates if the key has read-only access' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title is the human-readable name for the key' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL is the API URL for this key',
    }),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'PublicKey publickey is a user key to push code to repository' })

export type PublicKey = Schema.Schema.Type<typeof PublicKeySchema>

export const PullRequestAutoMergeSchema = Schema.Struct({
  commit_message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message of the resulting merge commit' }),
  ),
  commit_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the resulting merge commit' }),
  ),
  enabled_by: Schema.optionalKey(UserSchema),
  merge_method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The merge method that will be used, eg: "merge", "rebase", "rebase-merge", "squash", "fast-forward-only"',
    }),
  ),
}).annotate({
  description:
    'PullRequestAutoMerge represents a pull request scheduled to auto merge when all checks succeed',
})

export type PullRequestAutoMerge = Schema.Schema.Type<typeof PullRequestAutoMergeSchema>

export const PullRequestSchema = Schema.Struct({
  additions: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of lines added in the pull request' }),
  ),
  allow_maintainer_edit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether maintainers can edit the pull request' }),
  ),
  assignee: Schema.optionalKey(UserSchema),
  assignees: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({
      description: 'The list of users assigned to the pull request',
    }),
  ),
  auto_merge: Schema.optionalKey(PullRequestAutoMergeSchema),
  base: Schema.optionalKey(PRBranchInfoSchema),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description body of the pull request' }),
  ),
  changed_files: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of files changed in the pull request' }),
  ),
  closed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  comments: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of comments on the pull request' }),
  ),
  content_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The version of the pull request content for optimistic locking' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  deletions: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of lines deleted in the pull request' }),
  ),
  diff_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to download the diff patch',
    }),
  ),
  draft: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the pull request is a draft' }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  head: Schema.optionalKey(PRBranchInfoSchema),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The HTML URL to view the pull request',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the pull request' }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the pull request conversation is locked' }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({ description: 'The labels attached to the pull request' }),
  ),
  merge_base: Schema.optionalKey(
    Schema.String.annotate({ description: 'The merge base commit SHA' }),
  ),
  merge_commit_sha: Schema.optionalKey(
    Schema.String.annotate({ description: 'The SHA of the merge commit' }),
  ),
  mergeable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the pull request can be merged' }),
  ),
  merged: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the pull request has been merged' }),
  ),
  merged_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  merged_by: Schema.optionalKey(UserSchema),
  milestone: Schema.optionalKey(MilestoneSchema),
  number: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The pull request number' }),
  ),
  patch_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to download the patch file',
    }),
  ),
  pin_order: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The pin order for the pull request' }),
  ),
  requested_reviewers: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({
      description: 'The users requested to review the pull request',
    }),
  ),
  requested_reviewers_teams: Schema.optionalKey(
    Schema.Array(TeamSchema).annotate({
      description: 'The teams requested to review the pull request',
    }),
  ),
  review_comments: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'number of review comments made on the diff of a PR review (not including comments on commits or issues in a PR)',
      }),
  ),
  state: Schema.optionalKey(
    StateTypeSchema.annotate({ description: 'The current state of the pull request' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the pull request' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The API URL of the pull request',
    }),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'PullRequest represents a pull request' })

export type PullRequest = Schema.Schema.Type<typeof PullRequestSchema>

export const PullReviewSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  comments_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  commit_id: Schema.optionalKey(Schema.String),
  dismissed: Schema.optionalKey(Schema.Boolean),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'HTMLURL is the web URL for viewing the review',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  official: Schema.optionalKey(Schema.Boolean),
  pull_request_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'HTMLPullURL is the web URL for the pull request',
    }),
  ),
  stale: Schema.optionalKey(Schema.Boolean),
  state: Schema.optionalKey(ReviewStateTypeSchema),
  submitted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  team: Schema.optionalKey(TeamSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'PullReview represents a pull request review' })

export type PullReview = Schema.Schema.Type<typeof PullReviewSchema>

export const PullReviewCommentSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  commit_id: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  diff_hunk: Schema.optionalKey(Schema.String),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  original_commit_id: Schema.optionalKey(Schema.String),
  original_position: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  path: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  ),
  pull_request_review_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  pull_request_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  resolver: Schema.optionalKey(UserSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'PullReviewComment represents a comment on a pull request review' })

export type PullReviewComment = Schema.Schema.Type<typeof PullReviewCommentSchema>

export const PullReviewRequestOptionsSchema = Schema.Struct({
  reviewers: Schema.optionalKey(Schema.Array(Schema.String)),
  team_reviewers: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description: 'PullReviewRequestOptions are options to add or remove pull request review requests',
})

export type PullReviewRequestOptions = Schema.Schema.Type<typeof PullReviewRequestOptionsSchema>

export const PushMirrorSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  interval: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sync interval for automatic updates' }),
  ),
  last_error: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last error message encountered during sync' }),
  ),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  remote_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'The remote repository URL being mirrored to' }),
  ),
  remote_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the remote in the git configuration' }),
  ),
  repo_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the source repository' }),
  ),
  sync_on_commit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to sync on every commit' }),
  ),
}).annotate({ description: 'PushMirror represents information of a push mirror' })

export type PushMirror = Schema.Schema.Type<typeof PushMirrorSchema>

export const ReactionSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The reaction content (e.g., emoji or reaction type)' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the reaction was created' }),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({ description: 'Reaction contain one reaction' })

export type Reaction = Schema.Schema.Type<typeof ReactionSchema>

export const ReferenceSchema = Schema.Struct({
  object: Schema.optionalKey(GitObjectSchema),
  ref: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the Git reference (e.g., refs/heads/main)',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to access this Git reference',
    }),
  ),
})

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const ReleaseSchema = Schema.Struct({
  assets: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({ description: 'The files attached to the release' }),
  ),
  author: Schema.optionalKey(UserSchema),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'The release notes or description' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  draft: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the release is a draft' }),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The HTML URL to view the release',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the release' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display title of the release' }),
  ),
  prerelease: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the release is a prerelease' }),
  ),
  published_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tag_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the git tag associated with the release' }),
  ),
  tarball_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to download the tarball archive',
    }),
  ),
  target_commitish: Schema.optionalKey(
    Schema.String.annotate({ description: 'The target commitish for the release' }),
  ),
  upload_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL template for uploading release assets',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The API URL of the release',
    }),
  ),
  zipball_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to download the zip archive',
    }),
  ),
}).annotate({ description: 'Release represents a repository release' })

export type Release = Schema.Schema.Type<typeof ReleaseSchema>

export const RenameBranchRepoOptionSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'New branch name' }),
}).annotate({
  description: 'RenameBranchRepoOption options when renaming a branch in a repository',
})

export type RenameBranchRepoOption = Schema.Schema.Type<typeof RenameBranchRepoOptionSchema>

export const RenameOrgOptionSchema = Schema.Struct({
  new_name: Schema.String.annotate({
    description: 'New username for this org. This name cannot be in use yet by any other user.',
  }),
}).annotate({ description: 'RenameOrgOption options when renaming an organization' })

export type RenameOrgOption = Schema.Schema.Type<typeof RenameOrgOptionSchema>

export const RenameUserOptionSchema = Schema.Struct({
  new_username: Schema.String.annotate({
    description: 'New username for this user. This name cannot be in use yet by any other user.',
  }),
}).annotate({ description: 'RenameUserOption options when renaming a user' })

export type RenameUserOption = Schema.Schema.Type<typeof RenameUserOptionSchema>

export const RepoCollaboratorPermissionSchema = Schema.Struct({
  permission: Schema.optionalKey(
    AccessLevelNameSchema.annotate({ description: 'Permission level of the collaborator' }),
  ),
  role_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'RoleName is the name of the permission role' }),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description: 'RepoCollaboratorPermission to get repository permission for a collaborator',
})

export type RepoCollaboratorPermission = Schema.Schema.Type<typeof RepoCollaboratorPermissionSchema>

export const RepoTopicOptionsSchema = Schema.Struct({
  topics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'list of topic names' }),
  ),
}).annotate({ description: 'RepoTopicOptions a collection of repo topic names' })

export type RepoTopicOptions = Schema.Schema.Type<typeof RepoTopicOptionsSchema>

export const RunDetailsSchema = Schema.Struct({
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  run_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  workflow_run_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ description: 'RunDetails returns workflow_dispatch runid and url' })

export type RunDetails = Schema.Schema.Type<typeof RunDetailsSchema>

export const SearchResultsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(RepositorySchema).annotate({
      description: 'Data contains the repository search results',
    }),
  ),
  ok: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'OK indicates if the search was successful' }),
  ),
}).annotate({ description: 'SearchResults results of a successful search' })

export type SearchResults = Schema.Schema.Type<typeof SearchResultsSchema>

export const SecretSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "the secret's description" }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "the secret's name" })),
}).annotate({ description: 'Secret represents a secret' })

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const ServerVersionSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version is the server version string' }),
  ),
}).annotate({ description: 'ServerVersion wraps the version of the server' })

export type ServerVersion = Schema.Schema.Type<typeof ServerVersionSchema>

export const StopWatchSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Created is the time when the stopwatch was started' }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({ description: 'Duration is a human-readable duration string' }),
  ),
  issue_index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'IssueIndex is the index number of the associated issue' }),
  ),
  issue_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'IssueTitle is the title of the associated issue' }),
  ),
  repo_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'RepoName is the name of the repository' }),
  ),
  repo_owner_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'RepoOwnerName is the name of the repository owner' }),
  ),
  seconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Seconds is the total elapsed time in seconds' }),
  ),
}).annotate({ description: 'StopWatch represent a running stopwatch' })

export type StopWatch = Schema.Schema.Type<typeof StopWatchSchema>

export const SubmitPullReviewOptionsSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String),
  event: Schema.optionalKey(ReviewStateTypeSchema),
}).annotate({
  description: 'SubmitPullReviewOptions are options to submit a pending pull request review',
})

export type SubmitPullReviewOptions = Schema.Schema.Type<typeof SubmitPullReviewOptionsSchema>

export const TagSchema = Schema.Struct({
  commit: Schema.optionalKey(CommitMetaSchema),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID (SHA) of the tag' })),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The message associated with the tag' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the tag' })),
  tarball_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to download the tarball archive',
    }),
  ),
  zipball_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL to download the zipball archive',
    }),
  ),
}).annotate({ description: 'Tag represents a repository tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TagProtectionSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the tag protection was created' }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the tag protection' }),
  ),
  name_pattern: Schema.optionalKey(
    Schema.String.annotate({ description: 'The pattern to match tag names for protection' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the tag protection was last updated' }),
  ),
  whitelist_teams: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of team names allowed to create/delete protected tags',
    }),
  ),
  whitelist_usernames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of usernames allowed to create/delete protected tags',
    }),
  ),
}).annotate({ description: 'TagProtection represents a tag protection' })

export type TagProtection = Schema.Schema.Type<typeof TagProtectionSchema>

export const TimeStampSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({ description: 'TimeStamp defines a timestamp' })

export type TimeStamp = Schema.Schema.Type<typeof TimeStampSchema>

export const TrackedTimeSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the tracked time entry' }),
  ),
  issue: Schema.optionalKey(IssueSchema),
  issue_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'deprecated (only for backwards compatibility)',
        jsonSchemaDeprecated: true,
      }),
  ),
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Time in seconds' }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'deprecated (only for backwards compatibility)',
        jsonSchemaDeprecated: true,
      }),
  ),
  user_name: Schema.optionalKey(Schema.String.annotate({ description: 'username of the user' })),
}).annotate({ description: 'TrackedTime worked time for an issue / pr' })

export type TrackedTime = Schema.Schema.Type<typeof TrackedTimeSchema>

export const TimelineCommentSchema = Schema.Struct({
  assignee: Schema.optionalKey(UserSchema),
  assignee_team: Schema.optionalKey(TeamSchema),
  body: Schema.optionalKey(
    Schema.String.annotate({ description: 'Body contains the timeline event content' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dependent_issue: Schema.optionalKey(IssueSchema),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'HTMLURL is the web URL for viewing the comment',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'ID is the unique identifier for the timeline comment' }),
  ),
  issue_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'IssueURL is the API URL for the issue',
    }),
  ),
  label: Schema.optionalKey(LabelSchema),
  milestone: Schema.optionalKey(MilestoneSchema),
  new_ref: Schema.optionalKey(Schema.String),
  new_title: Schema.optionalKey(Schema.String),
  old_milestone: Schema.optionalKey(MilestoneSchema),
  old_project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  old_ref: Schema.optionalKey(Schema.String),
  old_title: Schema.optionalKey(Schema.String),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  pull_request_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'PRURL is the API URL for the pull request (if applicable)',
    }),
  ),
  ref_action: Schema.optionalKey(Schema.String),
  ref_comment: Schema.optionalKey(CommentSchema),
  ref_commit_sha: Schema.optionalKey(
    Schema.String.annotate({ description: 'commit SHA where issue/PR was referenced' }),
  ),
  ref_issue: Schema.optionalKey(IssueSchema),
  removed_assignee: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'whether the assignees were removed or added' }),
  ),
  resolve_doer: Schema.optionalKey(UserSchema),
  review_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  tracked_time: Schema.optionalKey(TrackedTimeSchema),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type indicates the type of timeline event' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  user: Schema.optionalKey(UserSchema),
}).annotate({
  description:
    'TimelineComment represents a timeline comment (comment of any type) on a commit or issue',
})

export type TimelineComment = Schema.Schema.Type<typeof TimelineCommentSchema>

export const TopicResponseSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the topic was created' }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The unique identifier of the topic' }),
  ),
  repo_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of repositories using this topic' }),
  ),
  topic_name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the topic' })),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the topic was last updated' }),
  ),
}).annotate({ description: 'TopicResponse for returning topics' })

export type TopicResponse = Schema.Schema.Type<typeof TopicResponseSchema>

export const TopicListResponseSchema = Schema.Struct({
  topics: Schema.optionalKey(Schema.Array(TopicResponseSchema)),
}).annotate({ description: 'TopicListResponse returns a list of TopicResponse' })

export type TopicListResponse = Schema.Schema.Type<typeof TopicListResponseSchema>

export const TopicNameSchema = Schema.Struct({
  topics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'List of topic names' }),
  ),
}).annotate({ description: 'TopicName a list of repo topic names' })

export type TopicName = Schema.Schema.Type<typeof TopicNameSchema>

export const TransferRepoOptionSchema = Schema.Struct({
  new_owner: Schema.String,
  team_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
    }),
  ),
}).annotate({ description: "TransferRepoOption options when transfer a repository's ownership" })

export type TransferRepoOption = Schema.Schema.Type<typeof TransferRepoOptionSchema>

export const UpdateBranchProtectionPrioriesSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
}).annotate({
  description:
    'UpdateBranchProtectionPriories a list to update the branch protection rule priorities',
})

export type UpdateBranchProtectionPriories = Schema.Schema.Type<
  typeof UpdateBranchProtectionPrioriesSchema
>

export const UpdateBranchRepoOptionSchema = Schema.Struct({
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Force update even if the change is not a fast-forward',
    }),
  ),
  new_commit_id: Schema.String.annotate({
    description: 'New commit SHA (or any ref) the branch should point to',
  }),
  old_commit_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Expected old commit SHA of the branch; if provided it must match the current tip',
    }),
  ),
}).annotate({
  description: 'UpdateBranchRepoOption options when updating a branch reference in a repository',
})

export type UpdateBranchRepoOption = Schema.Schema.Type<typeof UpdateBranchRepoOptionSchema>

export const UpdateFileOptionsSchema = Schema.Struct({
  author: Schema.optionalKey(IdentitySchema),
  branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
    }),
  ),
  committer: Schema.optionalKey(IdentitySchema),
  content: Schema.String.annotate({ description: 'content must be base64 encoded' }),
  dates: Schema.optionalKey(CommitDateOptionsSchema),
  force_push: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'force_push (optional) will do a force-push if the new branch already exists',
    }),
  ),
  from_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
    }),
  ),
  new_branch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
    }),
  ),
  sha: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
    }),
  ),
  signoff: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
    }),
  ),
}).annotate({
  description:
    'UpdateFileOptions options for updating or creating a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
})

export type UpdateFileOptions = Schema.Schema.Type<typeof UpdateFileOptionsSchema>

export const UpdatePullReviewOptionsSchema = Schema.Struct({ body: Schema.String }).annotate({
  description:
    'UpdatePullReviewOptions are options to update the body of a submitted pull request review',
})

export type UpdatePullReviewOptions = Schema.Schema.Type<typeof UpdatePullReviewOptionsSchema>

export const UpdateRepoAvatarOptionSchema = Schema.Struct({
  image: Schema.optionalKey(
    Schema.String.annotate({ description: 'image must be base64 encoded' }),
  ),
}).annotate({ description: 'UpdateRepoAvatarUserOption options when updating the repo avatar' })

export type UpdateRepoAvatarOption = Schema.Schema.Type<typeof UpdateRepoAvatarOptionSchema>

export const UpdateUserAvatarOptionSchema = Schema.Struct({
  image: Schema.optionalKey(
    Schema.String.annotate({ description: 'image must be base64 encoded' }),
  ),
}).annotate({ description: 'UpdateUserAvatarUserOption options when updating the user avatar' })

export type UpdateUserAvatarOption = Schema.Schema.Type<typeof UpdateUserAvatarOptionSchema>

export const UpdateVariableOptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the variable to update' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "New name for the variable. If the field is empty, the variable name won't be updated.",
    }),
  ),
  value: Schema.String.annotate({ description: 'Value of the variable to update' }),
}).annotate({ description: 'UpdateVariableOption the option when updating variable' })

export type UpdateVariableOption = Schema.Schema.Type<typeof UpdateVariableOptionSchema>

export const UserBadgeOptionSchema = Schema.Struct({
  badge_slugs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['badge1', 'badge2']] }),
  ),
}).annotate({ description: 'UserBadgeOption options for link between users and badges' })

export type UserBadgeOption = Schema.Schema.Type<typeof UserBadgeOptionSchema>

export const UserHeatmapDataSchema = Schema.Struct({
  contributions: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  timestamp: Schema.optionalKey(TimeStampSchema),
}).annotate({ description: 'UserHeatmapData represents the data needed to create a heatmap' })

export type UserHeatmapData = Schema.Schema.Type<typeof UserHeatmapDataSchema>

export const UserSettingsSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  diff_view_style: Schema.optionalKey(Schema.String),
  full_name: Schema.optionalKey(Schema.String),
  hide_activity: Schema.optionalKey(Schema.Boolean),
  hide_email: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Privacy' })),
  language: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  theme: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
}).annotate({ description: 'UserSettings represents user settings' })

export type UserSettings = Schema.Schema.Type<typeof UserSettingsSchema>

export const UserSettingsOptionsSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  diff_view_style: Schema.optionalKey(Schema.String),
  full_name: Schema.optionalKey(Schema.String),
  hide_activity: Schema.optionalKey(Schema.Boolean),
  hide_email: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Privacy' })),
  language: Schema.optionalKey(Schema.String),
  location: Schema.optionalKey(Schema.String),
  theme: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
}).annotate({ description: 'UserSettingsOptions represents options to change user settings' })

export type UserSettingsOptions = Schema.Schema.Type<typeof UserSettingsOptionsSchema>

export const WatchInfoSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the watch status was created' }),
  ),
  ignored: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether notifications for the repository are ignored',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The reason for the current watch status' }),
  ),
  repository_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the repository being watched',
    }),
  ),
  subscribed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the repository is being watched for notifications',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL for managing the watch status',
    }),
  ),
}).annotate({ description: 'WatchInfo represents an API watch status of one repository' })

export type WatchInfo = Schema.Schema.Type<typeof WatchInfoSchema>

export const WikiCommitSchema = Schema.Struct({
  author: Schema.optionalKey(CommitUserSchema),
  commiter: Schema.optionalKey(CommitUserSchema),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'The commit message' })),
  sha: Schema.optionalKey(Schema.String.annotate({ description: 'The commit SHA hash' })),
}).annotate({ description: 'WikiCommit page commit/revision' })

export type WikiCommit = Schema.Schema.Type<typeof WikiCommitSchema>

export const WikiCommitListSchema = Schema.Struct({
  commits: Schema.optionalKey(
    Schema.Array(WikiCommitSchema).annotate({ description: 'The list of wiki commits' }),
  ),
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The total count of commits' }),
  ),
}).annotate({ description: 'WikiCommitList commit/revision list' })

export type WikiCommitList = Schema.Schema.Type<typeof WikiCommitListSchema>

export const WikiPageSchema = Schema.Struct({
  commit_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of commits that modified this page' }),
  ),
  content_base64: Schema.optionalKey(
    Schema.String.annotate({ description: 'Page content, base64 encoded' }),
  ),
  footer: Schema.optionalKey(
    Schema.String.annotate({ description: 'The footer content for the wiki page' }),
  ),
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The HTML URL to view the wiki page',
    }),
  ),
  last_commit: Schema.optionalKey(WikiCommitSchema),
  sidebar: Schema.optionalKey(
    Schema.String.annotate({ description: 'The sidebar content for the wiki page' }),
  ),
  sub_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The sub URL path for the wiki page',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the wiki page' })),
}).annotate({ description: 'WikiPage a wiki page' })

export type WikiPage = Schema.Schema.Type<typeof WikiPageSchema>

export const WikiPageMetaDataSchema = Schema.Struct({
  html_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The HTML URL to view the wiki page',
    }),
  ),
  last_commit: Schema.optionalKey(WikiCommitSchema),
  sub_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The sub URL path for the wiki page',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the wiki page' })),
}).annotate({ description: 'WikiPageMetaData wiki page meta information' })

export type WikiPageMetaData = Schema.Schema.Type<typeof WikiPageMetaDataSchema>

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
  content: { 'application/json': { schema: Schema.Array(AccessTokenSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(ActivitySchema) } },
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
  content: { 'application/json': { schema: Schema.Array(AttachmentSchema) } },
  description: 'AttachmentList',
}
export const BadgeListResponse = {
  content: { 'application/json': { schema: Schema.Array(BadgeSchema) } },
  description: 'BadgeList',
}
export const BranchResponse = {
  content: { 'application/json': { schema: BranchSchema } },
  description: 'Branch',
}
export const BranchListResponse = {
  content: { 'application/json': { schema: Schema.Array(BranchSchema) } },
  description: 'BranchList',
}
export const BranchProtectionResponse = {
  content: { 'application/json': { schema: BranchProtectionSchema } },
  description: 'BranchProtection',
}
export const BranchProtectionListResponse = {
  content: { 'application/json': { schema: Schema.Array(BranchProtectionSchema) } },
  description: 'BranchProtectionList',
}
export const ChangedFileListResponse = {
  content: { 'application/json': { schema: Schema.Array(ChangedFileSchema) } },
  description: 'ChangedFileList',
  headers: {
    'X-HasMore': { description: 'True if there is another page', schema: Schema.Boolean },
    'X-Page': {
      description: 'The current page',
      schema: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    },
    'X-PageCount': {
      description: 'Total number of pages',
      schema: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    },
    'X-PerPage': {
      description: 'Files per page',
      schema: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    },
    'X-Total-Count': {
      description: 'Total file count',
      schema: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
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
  content: { 'application/json': { schema: Schema.Array(CommentSchema) } },
  description: 'CommentList',
}
export const CommitResponse = {
  content: { 'application/json': { schema: CommitSchema } },
  description: 'Commit',
}
export const CommitListResponse = {
  content: { 'application/json': { schema: Schema.Array(CommitSchema) } },
  description: 'CommitList',
  headers: {
    'X-HasMore': { description: 'True if there is another page', schema: Schema.Boolean },
    'X-Page': {
      description: 'The current page',
      schema: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    },
    'X-PageCount': {
      description: 'Total number of pages',
      schema: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    },
    'X-PerPage': {
      description: 'Commits per page',
      schema: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    },
    'X-Total-Count': {
      description: 'Total commit count',
      schema: Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    },
  },
}
export const CommitStatusResponse = {
  content: { 'application/json': { schema: CommitStatusSchema } },
  description: 'CommitStatus',
}
export const CommitStatusListResponse = {
  content: { 'application/json': { schema: Schema.Array(CommitStatusSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(ContentsResponseSchema) } },
  description: 'ContentsListResponse',
}
export const ContentsResponseResponse = {
  content: { 'application/json': { schema: ContentsResponseSchema } },
  description: 'ContentsResponse',
}
export const CronListResponse = {
  content: { 'application/json': { schema: Schema.Array(CronSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(DeployKeySchema) } },
  description: 'DeployKeyList',
}
export const EmailListResponse = {
  content: { 'application/json': { schema: Schema.Array(EmailSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(GPGKeySchema) } },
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
  content: { 'application/json': { schema: Schema.Array(GitHookSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(Schema.String) } },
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
  content: { 'application/json': { schema: Schema.Array(HookDeliverySchema) } },
  description: 'HookDeliveryList',
}
export const HookListResponse = {
  content: { 'application/json': { schema: Schema.Array(HookSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(IssueSchema) } },
  description: 'IssueList',
}
export const IssueTemplatesResponse = {
  content: { 'application/json': { schema: Schema.Array(IssueTemplateSchema) } },
  description: 'IssueTemplates',
}
export const LabelResponse = {
  content: { 'application/json': { schema: LabelSchema } },
  description: 'Label',
}
export const LabelListResponse = {
  content: { 'application/json': { schema: Schema.Array(LabelSchema) } },
  description: 'LabelList',
}
export const LabelTemplateInfoResponse = {
  content: { 'application/json': { schema: Schema.Array(LabelTemplateSchema) } },
  description: 'LabelTemplateInfo',
}
export const LabelTemplateListResponse = {
  content: { 'application/json': { schema: Schema.Array(Schema.String) } },
  description: 'LabelTemplateList',
}
export const LanguageStatisticsResponse = {
  content: {
    'application/json': {
      schema: Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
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
  content: { 'application/json': { schema: Schema.Array(LicensesTemplateListEntrySchema) } },
  description: 'LicenseTemplateList',
}
export const LicensesListResponse = {
  content: { 'application/json': { schema: Schema.Array(Schema.String) } },
  description: 'LicensesList',
}
export const MarkdownRenderResponse = {
  content: { 'application/json': { schema: Schema.String } },
  description: 'MarkdownRender is a rendered markdown document',
}
export const MarkupRenderResponse = {
  content: { 'application/json': { schema: Schema.String } },
  description: 'MarkupRender is a rendered markup document',
}
export const MergeQueueEntryResponse = {
  content: { 'application/json': { schema: MergeQueueEntrySchema } },
  description: 'MergeQueueEntry',
}
export const MergeQueueEntryListResponse = {
  content: { 'application/json': { schema: Schema.Array(MergeQueueEntrySchema) } },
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
  content: { 'application/json': { schema: Schema.Array(MilestoneSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(NotificationThreadSchema) } },
  description: 'NotificationThreadList',
}
export const OAuth2ApplicationResponse = {
  content: { 'application/json': { schema: OAuth2ApplicationSchema } },
  description: 'OAuth2Application',
}
export const OAuth2ApplicationListResponse = {
  content: { 'application/json': { schema: Schema.Array(OAuth2ApplicationSchema) } },
  description: 'OAuth2ApplicationList represents a list of OAuth2 applications.',
}
export const OrganizationResponse = {
  content: { 'application/json': { schema: OrganizationSchema } },
  description: 'Organization',
}
export const OrganizationListResponse = {
  content: { 'application/json': { schema: Schema.Array(OrganizationSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(PackageFileSchema) } },
  description: 'PackageFileList',
}
export const PackageListResponse = {
  content: { 'application/json': { schema: Schema.Array(PackageSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(ProjectColumnSchema) } },
  description: 'ProjectColumnList',
}
export const ProjectListResponse = {
  content: { 'application/json': { schema: Schema.Array(ProjectSchema) } },
  description: 'ProjectList',
}
export const ProjectWorkflowResponse = {
  content: { 'application/json': { schema: ProjectWorkflowSchema } },
  description: 'ProjectWorkflow',
}
export const ProjectWorkflowListResponse = {
  content: { 'application/json': { schema: Schema.Array(ProjectWorkflowSchema) } },
  description: 'ProjectWorkflowList',
}
export const PublicKeyResponse = {
  content: { 'application/json': { schema: PublicKeySchema } },
  description: 'PublicKey',
}
export const PublicKeyListResponse = {
  content: { 'application/json': { schema: Schema.Array(PublicKeySchema) } },
  description: 'PublicKeyList',
}
export const PullRequestResponse = {
  content: { 'application/json': { schema: PullRequestSchema } },
  description: 'PullRequest',
}
export const PullRequestListResponse = {
  content: { 'application/json': { schema: Schema.Array(PullRequestSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(PullReviewCommentSchema) } },
  description: 'PullCommentList',
}
export const PullReviewListResponse = {
  content: { 'application/json': { schema: Schema.Array(PullReviewSchema) } },
  description: 'PullReviewList',
}
export const PushMirrorResponse = {
  content: { 'application/json': { schema: PushMirrorSchema } },
  description: 'PushMirror',
}
export const PushMirrorListResponse = {
  content: { 'application/json': { schema: Schema.Array(PushMirrorSchema) } },
  description: 'PushMirrorList',
}
export const ReactionResponse = {
  content: { 'application/json': { schema: ReactionSchema } },
  description: 'Reaction',
}
export const ReactionListResponse = {
  content: { 'application/json': { schema: Schema.Array(ReactionSchema) } },
  description: 'ReactionList',
}
export const ReferenceListResponse = {
  content: { 'application/json': { schema: Schema.Array(ReferenceSchema) } },
  description: 'ReferenceList',
}
export const RegistrationTokenResponse = {
  description: 'RegistrationToken is response related to registration token',
  headers: { token: { schema: Schema.String } },
}
export const ReleaseResponse = {
  content: { 'application/json': { schema: ReleaseSchema } },
  description: 'Release',
}
export const ReleaseListResponse = {
  content: { 'application/json': { schema: Schema.Array(ReleaseSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(RepositorySchema) } },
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
  content: { 'application/json': { schema: Schema.Array(SecretSchema) } },
  description: 'SecretList',
}
export const ServerVersionResponse = {
  content: { 'application/json': { schema: ServerVersionSchema } },
  description: 'ServerVersion',
}
export const StopWatchListResponse = {
  content: { 'application/json': { schema: Schema.Array(StopWatchSchema) } },
  description: 'StopWatchList',
}
export const TagResponse = {
  content: { 'application/json': { schema: TagSchema } },
  description: 'Tag',
}
export const TagListResponse = {
  content: { 'application/json': { schema: Schema.Array(TagSchema) } },
  description: 'TagList',
}
export const TagProtectionResponse = {
  content: { 'application/json': { schema: TagProtectionSchema } },
  description: 'TagProtection',
}
export const TagProtectionListResponse = {
  content: { 'application/json': { schema: Schema.Array(TagProtectionSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(TeamSchema) } },
  description: 'TeamList',
}
export const TimelineListResponse = {
  content: { 'application/json': { schema: Schema.Array(TimelineCommentSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(TrackedTimeSchema) } },
  description: 'TrackedTimeList',
}
export const UserResponse = {
  content: { 'application/json': { schema: UserSchema } },
  description: 'User',
}
export const UserHeatmapDataResponse = {
  content: { 'application/json': { schema: Schema.Array(UserHeatmapDataSchema) } },
  description: 'UserHeatmapData',
}
export const UserListResponse = {
  content: { 'application/json': { schema: Schema.Array(UserSchema) } },
  description: 'UserList',
}
export const UserSettingsResponse = {
  content: { 'application/json': { schema: UserSettingsSchema } },
  description: 'UserSettings',
}
export const VariableListResponse = {
  content: { 'application/json': { schema: Schema.Array(ActionVariableSchema) } },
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
  content: { 'application/json': { schema: Schema.Array(WikiPageMetaDataSchema) } },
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
  content: { 'application/json': { schema: Schema.String } },
  description: 'APIString is a string response',
}

export const getAdminActionsJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema),
})

export const getAdminActionsRunnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionRunnersResponseSchema),
})

export const postAdminActionsRunnersRegistrationTokenHandler = defineHandler({})

export const getAdminActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ActionRunnerSchema),
})

export const deleteAdminActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String })),
})

export const patchAdminActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String })),
  json: Schema.toStandardSchemaV1(EditActionRunnerOptionSchema),
  response: Schema.toStandardSchemaV1(ActionRunnerSchema),
})

export const getAdminActionsRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      event: Schema.optionalKey(Schema.String),
      branch: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      actor: Schema.optionalKey(Schema.String),
      head_sha: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunsResponseSchema),
})

export const getAdminActionsVariablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActionVariableSchema)),
})

export const getAdminActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String })),
  response: Schema.toStandardSchemaV1(ActionVariableSchema),
})

export const putAdminActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateVariableOptionSchema),
})

export const postAdminActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateVariableOptionSchema),
})

export const deleteAdminActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String })),
})

export const getAdminCronHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CronSchema)),
})

export const postAdminCronTaskHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ task: Schema.String })),
})

export const getAdminEmailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EmailSchema)),
})

export const getAdminEmailsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EmailSchema)),
})

export const getAdminHooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      type: Schema.Literals(['system', 'default', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('system')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HookSchema)),
})

export const postAdminHooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateHookOptionSchema),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const getAdminHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const deleteAdminHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchAdminHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditHookOptionSchema),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const getAdminOrgsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)),
})

export const getAdminPackagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PackageSchema)),
})

export const getAdminUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      source_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      login_name: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      visibility: Schema.optionalKey(Schema.String),
      is_active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      is_admin: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      is_restricted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      is_2fa_enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      is_prohibit_login: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postAdminUsersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateUserOptionSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteAdminUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      purge: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const patchAdminUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(EditUserOptionSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getAdminUsersUsernameBadgesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(BadgeSchema)),
})

export const postAdminUsersUsernameBadgesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(UserBadgeOptionSchema),
})

export const deleteAdminUsersUsernameBadgesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(UserBadgeOptionSchema),
})

export const postAdminUsersUsernameKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateKeyOptionSchema),
  response: Schema.toStandardSchemaV1(PublicKeySchema),
})

export const deleteAdminUsersUsernameKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postAdminUsersUsernameOrgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateOrgOptionSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const postAdminUsersUsernameRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(RenameUserOptionSchema),
})

export const postAdminUsersUsernameReposHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateRepoOptionSchema),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const getGitignoreTemplatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getGitignoreTemplatesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(GitignoreTemplateInfoSchema),
})

export const getLabelTemplatesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getLabelTemplatesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(LabelTemplateSchema)),
})

export const getLicensesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LicensesTemplateListEntrySchema)),
})

export const getLicensesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(LicenseTemplateInfoSchema),
})

export const postMarkdownHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkdownOptionSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postMarkdownRawHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postMarkupHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkupOptionSchema),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getNotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'status-types': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'subject-type': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['issue', 'pull', 'commit', 'repository']))),
        ),
      ),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationThreadSchema)),
})

export const putNotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      last_read_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      all: Schema.optionalKey(Schema.String),
      'status-types': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'to-status': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationThreadSchema)),
})

export const getNotificationsNewHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NotificationCountSchema),
})

export const getNotificationsThreadsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(NotificationThreadSchema),
})

export const patchNotificationsThreadsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'to-status': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('read'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationThreadSchema),
})

export const postOrgOrgReposHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateRepoOptionSchema),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const getOrgsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)),
})

export const postOrgsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateOrgOptionSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getOrgsOrgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const deleteOrgsOrgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
})

export const patchOrgsOrgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  json: Schema.toStandardSchemaV1(EditOrgOptionSchema),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getOrgsOrgActionsJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema),
})

export const getOrgsOrgActionsRunnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionRunnersResponseSchema),
})

export const postOrgsOrgActionsRunnersRegistrationTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
})

export const getOrgsOrgActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, runner_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ActionRunnerSchema),
})

export const deleteOrgsOrgActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, runner_id: Schema.String })),
})

export const patchOrgsOrgActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, runner_id: Schema.String })),
  json: Schema.toStandardSchemaV1(EditActionRunnerOptionSchema),
  response: Schema.toStandardSchemaV1(ActionRunnerSchema),
})

export const getOrgsOrgActionsRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      event: Schema.optionalKey(Schema.String),
      branch: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      actor: Schema.optionalKey(Schema.String),
      head_sha: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunsResponseSchema),
})

export const getOrgsOrgActionsSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SecretSchema)),
})

export const putOrgsOrgActionsSecretsSecretnameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org: Schema.String, secretname: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrUpdateSecretOptionSchema),
})

export const deleteOrgsOrgActionsSecretsSecretnameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org: Schema.String, secretname: Schema.String }),
  ),
})

export const getOrgsOrgActionsVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActionVariableSchema)),
})

export const getOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org: Schema.String, variablename: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ActionVariableSchema),
})

export const putOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org: Schema.String, variablename: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateVariableOptionSchema),
})

export const postOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org: Schema.String, variablename: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateVariableOptionSchema),
})

export const deleteOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ org: Schema.String, variablename: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ActionVariableSchema),
})

export const getOrgsOrgActivitiesFeedsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)),
})

export const postOrgsOrgAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateUserAvatarOptionSchema),
})

export const deleteOrgsOrgAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
})

export const getOrgsOrgBlocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getOrgsOrgBlocksUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
})

export const putOrgsOrgBlocksUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ note: Schema.optionalKey(Schema.String) })),
})

export const deleteOrgsOrgBlocksUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
})

export const getOrgsOrgHooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HookSchema)),
})

export const postOrgsOrgHooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateHookOptionSchema),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const getOrgsOrgHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const deleteOrgsOrgHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchOrgsOrgHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditHookOptionSchema),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const getOrgsOrgLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LabelSchema)),
})

export const postOrgsOrgLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateLabelOptionSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const getOrgsOrgLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const deleteOrgsOrgLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, id: Schema.String })),
})

export const patchOrgsOrgLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(EditLabelOptionSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const getOrgsOrgMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getOrgsOrgMembersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
})

export const deleteOrgsOrgMembersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
})

export const getOrgsOrgProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.Literals(['open', 'closed', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('open')),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)),
})

export const postOrgsOrgProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateProjectOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getOrgsOrgProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const deleteOrgsOrgProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchOrgsOrgProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditProjectOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getOrgsOrgProjectsIdColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectColumnSchema)),
})

export const postOrgsOrgProjectsIdColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateProjectColumnOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectColumnSchema),
})

export const postOrgsOrgProjectsIdColumnsMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MoveProjectColumnsOptionSchema),
})

export const getOrgsOrgProjectsIdColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectColumnSchema),
})

export const deleteOrgsOrgProjectsIdColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchOrgsOrgProjectsIdColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditProjectColumnOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectColumnSchema),
})

export const postOrgsOrgProjectsIdColumnsColumnIdDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getOrgsOrgProjectsIdColumnsColumnIdIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IssueSchema)),
})

export const postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      issue_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      issue_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postOrgsOrgProjectsIdIssuesIssueIdMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      issue_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MoveProjectIssueOptionSchema),
})

export const getOrgsOrgProjectsIdWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectWorkflowSchema)),
})

export const postOrgsOrgProjectsIdWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateProjectWorkflowOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectWorkflowSchema),
})

export const getOrgsOrgProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      workflow_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectWorkflowSchema),
})

export const deleteOrgsOrgProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      workflow_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchOrgsOrgProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      workflow_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditProjectWorkflowOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectWorkflowSchema),
})

export const getOrgsOrgPublicMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getOrgsOrgPublicMembersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
})

export const putOrgsOrgPublicMembersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
})

export const deleteOrgsOrgPublicMembersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String, username: Schema.String })),
})

export const postOrgsOrgRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  json: Schema.toStandardSchemaV1(RenameOrgOptionSchema),
})

export const getOrgsOrgReposHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)),
})

export const postOrgsOrgReposHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateRepoOptionSchema),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const deleteOrgsOrgReposHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
})

export const getOrgsOrgTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const postOrgsOrgTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateTeamOptionSchema),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const getOrgsOrgTeamsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ org: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      include_desc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(TeamSchema)),
      ok: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getPackagesOwnerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      type: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PackageSchema)),
})

export const getPackagesOwnerTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PackageSchema)),
})

export const deletePackagesOwnerTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
  ),
})

export const getPackagesOwnerTypeNameLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PackageSchema),
})

export const postPackagesOwnerTypeNameLinkRepoNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      type: Schema.String,
      name: Schema.String,
      repo_name: Schema.String,
    }),
  ),
})

export const postPackagesOwnerTypeNameUnlinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, type: Schema.String, name: Schema.String }),
  ),
})

export const getPackagesOwnerTypeNameVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      type: Schema.String,
      name: Schema.String,
      version: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PackageSchema),
})

export const deletePackagesOwnerTypeNameVersionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      type: Schema.String,
      name: Schema.String,
      version: Schema.String,
    }),
  ),
})

export const getPackagesOwnerTypeNameVersionFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      type: Schema.String,
      name: Schema.String,
      version: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PackageFileSchema)),
})

export const getReposIssuesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.Literals(['open', 'closed', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('open')),
      ),
      labels: Schema.optionalKey(Schema.String),
      milestones: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['issues', 'pulls'])),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      assigned: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      created: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      mentioned: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      review_requested: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      reviewed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      owner: Schema.optionalKey(Schema.String),
      created_by: Schema.optionalKey(Schema.String),
      team: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IssueSchema)),
})

export const postReposMigrateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MigrateRepoOptionsSchema),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const getReposSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      topic: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      includeDesc: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      uid: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      priority_owner_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      team_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      starredBy: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      private: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      is_private: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      template: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      mode: Schema.optionalKey(Schema.String),
      exclusive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      sort: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchResultsSchema),
})

export const getReposOwnerRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const deleteReposOwnerRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const patchReposOwnerRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(EditRepoOptionSchema),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const getReposOwnerRepoActionsArtifactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ActionArtifactsResponseSchema),
})

export const getReposOwnerRepoActionsArtifactsArtifactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, artifact_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ActionArtifactSchema),
})

export const deleteReposOwnerRepoActionsArtifactsArtifactIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, artifact_id: Schema.String }),
  ),
})

export const getReposOwnerRepoActionsArtifactsArtifactIdZipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, artifact_id: Schema.String }),
  ),
})

export const getReposOwnerRepoActionsJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema),
})

export const getReposOwnerRepoActionsJobsJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, job_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowJobSchema),
})

export const getReposOwnerRepoActionsJobsJobIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      job_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getReposOwnerRepoActionsRunnersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionRunnersResponseSchema),
})

export const postReposOwnerRepoActionsRunnersRegistrationTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const getReposOwnerRepoActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, runner_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ActionRunnerSchema),
})

export const deleteReposOwnerRepoActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, runner_id: Schema.String }),
  ),
})

export const patchReposOwnerRepoActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, runner_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(EditActionRunnerOptionSchema),
  response: Schema.toStandardSchemaV1(ActionRunnerSchema),
})

export const getReposOwnerRepoActionsRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      event: Schema.optionalKey(Schema.String),
      branch: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      actor: Schema.optionalKey(Schema.String),
      head_sha: Schema.optionalKey(Schema.String),
      exclude_pull_requests: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunsResponseSchema),
})

export const getReposOwnerRepoActionsRunsRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunSchema),
})

export const deleteReposOwnerRepoActionsRunsRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postReposOwnerRepoActionsRunsRunApproveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunSchema),
})

export const getReposOwnerRepoActionsRunsRunArtifactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ActionArtifactsResponseSchema),
})

export const getReposOwnerRepoActionsRunsRunAttemptsAttemptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      attempt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunSchema),
})

export const getReposOwnerRepoActionsRunsRunAttemptsAttemptJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      attempt: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema),
})

export const postReposOwnerRepoActionsRunsRunCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunSchema),
})

export const postReposOwnerRepoActionsRunsRunForceCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunSchema),
})

export const getReposOwnerRepoActionsRunsRunJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema),
})

export const postReposOwnerRepoActionsRunsRunJobsJobIdRerunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      job_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowJobSchema),
})

export const getReposOwnerRepoActionsRunsRunLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postReposOwnerRepoActionsRunsRunRerunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunSchema),
})

export const postReposOwnerRepoActionsRunsRunRerunFailedJobsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      run: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getReposOwnerRepoActionsSecretsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SecretSchema)),
})

export const putReposOwnerRepoActionsSecretsSecretnameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, secretname: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateOrUpdateSecretOptionSchema),
})

export const deleteReposOwnerRepoActionsSecretsSecretnameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, secretname: Schema.String }),
  ),
})

export const getReposOwnerRepoActionsTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionTaskResponseSchema),
})

export const getReposOwnerRepoActionsVariablesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActionVariableSchema)),
})

export const getReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, variablename: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ActionVariableSchema),
})

export const putReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, variablename: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateVariableOptionSchema),
})

export const postReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, variablename: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateVariableOptionSchema),
})

export const deleteReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, variablename: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ActionVariableSchema),
})

export const getReposOwnerRepoActionsWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(ActionWorkflowResponseSchema),
})

export const getReposOwnerRepoActionsWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowSchema),
})

export const putReposOwnerRepoActionsWorkflowsWorkflowIdDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
  ),
})

export const postReposOwnerRepoActionsWorkflowsWorkflowIdDispatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      return_run_details: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      scoped_workflow_source_repo_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateActionWorkflowDispatchSchema),
  response: Schema.toStandardSchemaV1(RunDetailsSchema),
})

export const putReposOwnerRepoActionsWorkflowsWorkflowIdEnableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
  ),
})

export const getReposOwnerRepoActionsWorkflowsWorkflowIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      event: Schema.optionalKey(Schema.String),
      branch: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      actor: Schema.optionalKey(Schema.String),
      head_sha: Schema.optionalKey(Schema.String),
      exclude_pull_requests: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      scoped_workflow_source_repo_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunsResponseSchema),
})

export const getReposOwnerRepoActivitiesFeedsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)),
})

export const getReposOwnerRepoArchiveArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, archive: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
})

export const getReposOwnerRepoAssigneesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getReposOwnerRepoAssigneesAssigneeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, assignee: Schema.String }),
  ),
})

export const postReposOwnerRepoAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateRepoAvatarOptionSchema),
})

export const deleteReposOwnerRepoAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const getReposOwnerRepoBranchProtectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(BranchProtectionSchema)),
})

export const postReposOwnerRepoBranchProtectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateBranchProtectionOptionSchema),
  response: Schema.toStandardSchemaV1(BranchProtectionSchema),
})

export const postReposOwnerRepoBranchProtectionsPriorityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateBranchProtectionPrioriesSchema),
})

export const getReposOwnerRepoBranchProtectionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(BranchProtectionSchema),
})

export const deleteReposOwnerRepoBranchProtectionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
  ),
})

export const patchReposOwnerRepoBranchProtectionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(EditBranchProtectionOptionSchema),
  response: Schema.toStandardSchemaV1(BranchProtectionSchema),
})

export const getReposOwnerRepoBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BranchSchema)),
})

export const postReposOwnerRepoBranchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateBranchRepoOptionSchema),
  response: Schema.toStandardSchemaV1(BranchSchema),
})

export const getReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(BranchSchema),
})

export const putReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateBranchRepoOptionSchema),
})

export const deleteReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
  ),
})

export const patchReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RenameBranchRepoOptionSchema),
})

export const getReposOwnerRepoCodeSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      ref: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CodeSearchResultsSchema),
})

export const getReposOwnerRepoCollaboratorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getReposOwnerRepoCollaboratorsCollaboratorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
  ),
})

export const putReposOwnerRepoCollaboratorsCollaboratorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(AddCollaboratorOptionSchema),
})

export const deleteReposOwnerRepoCollaboratorsCollaboratorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
  ),
})

export const getReposOwnerRepoCollaboratorsCollaboratorPermissionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RepoCollaboratorPermissionSchema),
})

export const getReposOwnerRepoCommitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sha: Schema.optionalKey(Schema.String),
      path: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      stat: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      verification: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      files: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      not: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommitSchema)),
})

export const getReposOwnerRepoCommitsRefStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, ref: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CombinedStatusSchema),
})

export const getReposOwnerRepoCommitsRefStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, ref: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(
        Schema.Literals(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex']),
      ),
      state: Schema.optionalKey(
        Schema.Literals(['pending', 'success', 'error', 'failure', 'warning']),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommitStatusSchema)),
})

export const getReposOwnerRepoCommitsShaPullHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PullRequestSchema),
})

export const getReposOwnerRepoCompareBaseheadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, basehead: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      output: Schema.optionalKey(Schema.Literals(['diff', 'patch'])),
      verification: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      files: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CompareSchema),
})

export const getReposOwnerRepoContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ContentsResponseSchema)),
})

export const postReposOwnerRepoContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(ChangeFilesOptionsSchema),
  response: Schema.toStandardSchemaV1(FilesResponseSchema),
})

export const getReposOwnerRepoContentsExtFilepathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ref: Schema.optionalKey(Schema.String),
      includes: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContentsExtResponseSchema),
})

export const getReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ContentsResponseSchema),
})

export const putReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateFileOptionsSchema),
  response: Schema.toStandardSchemaV1(FileResponseSchema),
})

export const postReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateFileOptionsSchema),
  response: Schema.toStandardSchemaV1(FileResponseSchema),
})

export const deleteReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(DeleteFileOptionsSchema),
  response: Schema.toStandardSchemaV1(FileDeleteResponseSchema),
})

export const postReposOwnerRepoDiffpatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(ApplyDiffPatchFileOptionsSchema),
  response: Schema.toStandardSchemaV1(FileResponseSchema),
})

export const getReposOwnerRepoEditorconfigFilepathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
})

export const getReposOwnerRepoFileContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ ref: Schema.optionalKey(Schema.String), body: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ContentsResponseSchema)),
})

export const postReposOwnerRepoFileContentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(GetFilesOptionsSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(ContentsResponseSchema)),
})

export const getReposOwnerRepoForksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)),
})

export const postReposOwnerRepoForksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateForkOptionSchema),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const getReposOwnerRepoGitBlobsShaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GitBlobResponseSchema),
})

export const getReposOwnerRepoGitCommitsShaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      stat: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      verification: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      files: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommitSchema),
})

export const getReposOwnerRepoGitCommitsShaDiffTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      sha: Schema.String,
      diffType: Schema.Literals(['diff', 'patch']),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getReposOwnerRepoGitNotesShaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      verification: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      files: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(NoteSchema),
})

export const getReposOwnerRepoGitRefsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ReferenceSchema)),
})

export const getReposOwnerRepoGitRefsRefHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, ref: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReferenceSchema)),
})

export const getReposOwnerRepoGitTagsShaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(AnnotatedTagSchema),
})

export const getReposOwnerRepoGitTreesShaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      recursive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      per_page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GitTreeResponseSchema),
})

export const getReposOwnerRepoHooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HookSchema)),
})

export const postReposOwnerRepoHooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateHookOptionSchema),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const getReposOwnerRepoHooksGitHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(GitHookSchema)),
})

export const getReposOwnerRepoHooksGitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GitHookSchema),
})

export const deleteReposOwnerRepoHooksGitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
  ),
})

export const patchReposOwnerRepoHooksGitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(EditGitHookOptionSchema),
  response: Schema.toStandardSchemaV1(GitHookSchema),
})

export const getReposOwnerRepoHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const deleteReposOwnerRepoHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditHookOptionSchema),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const getReposOwnerRepoHooksIdDeliveriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HookDeliverySchema)),
})

export const getReposOwnerRepoHooksIdDeliveriesUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      uuid: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(HookDeliverySchema),
})

export const postReposOwnerRepoHooksIdTestsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
})

export const getReposOwnerRepoIssueConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(IssueConfigSchema),
})

export const getReposOwnerRepoIssueConfigValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(IssueConfigValidationSchema),
})

export const getReposOwnerRepoIssueTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(IssueTemplateSchema)),
})

export const getReposOwnerRepoIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(Schema.Literals(['closed', 'open', 'all'])),
      labels: Schema.optionalKey(Schema.String),
      q: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['issues', 'pulls'])),
      milestones: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_by: Schema.optionalKey(Schema.String),
      assigned_by: Schema.optionalKey(Schema.String),
      mentioned_by: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IssueSchema)),
})

export const postReposOwnerRepoIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateIssueOptionSchema),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const getReposOwnerRepoIssuesCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentSchema)),
})

export const getReposOwnerRepoIssuesCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const deleteReposOwnerRepoIssuesCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoIssuesCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditIssueCommentOptionSchema),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const getReposOwnerRepoIssuesCommentsIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)),
})

export const postReposOwnerRepoIssuesCommentsIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachment: Schema.instanceOf(File).annotate({ description: 'attachment to upload' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const getReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      attachment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      attachment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      attachment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditAttachmentOptionsSchema),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const getReposOwnerRepoIssuesCommentsIdReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReactionSchema)),
})

export const postReposOwnerRepoIssuesCommentsIdReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditReactionOptionSchema),
  response: Schema.toStandardSchemaV1(ReactionSchema),
})

export const deleteReposOwnerRepoIssuesCommentsIdReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditReactionOptionSchema),
})

export const getReposOwnerRepoIssuesPinnedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(IssueSchema)),
})

export const getReposOwnerRepoIssuesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const deleteReposOwnerRepoIssuesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoIssuesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditIssueOptionSchema),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const getReposOwnerRepoIssuesIndexAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)),
})

export const postReposOwnerRepoIssuesIndexAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachment: Schema.instanceOf(File).annotate({ description: 'attachment to upload' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const getReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      attachment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const deleteReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      attachment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      attachment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditAttachmentOptionsSchema),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const postReposOwnerRepoIssuesIndexAssigneesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IssueAssigneesOptionSchema),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const deleteReposOwnerRepoIssuesIndexAssigneesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IssueAssigneesOptionSchema),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const getReposOwnerRepoIssuesIndexAssigneesAssigneeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      assignee: Schema.String,
    }),
  ),
})

export const getReposOwnerRepoIssuesIndexBlocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IssueSchema)),
})

export const postReposOwnerRepoIssuesIndexBlocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(IssueMetaSchema),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const deleteReposOwnerRepoIssuesIndexBlocksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(IssueMetaSchema),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const getReposOwnerRepoIssuesIndexCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommentSchema)),
})

export const postReposOwnerRepoIssuesIndexCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateIssueCommentOptionSchema),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const deleteReposOwnerRepoIssuesIndexCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoIssuesIndexCommentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditIssueCommentOptionSchema),
  response: Schema.toStandardSchemaV1(CommentSchema),
})

export const postReposOwnerRepoIssuesIndexDeadlineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditDeadlineOptionSchema),
  response: Schema.toStandardSchemaV1(IssueDeadlineSchema),
})

export const getReposOwnerRepoIssuesIndexDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IssueSchema)),
})

export const postReposOwnerRepoIssuesIndexDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(IssueMetaSchema),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const deleteReposOwnerRepoIssuesIndexDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(IssueMetaSchema),
  response: Schema.toStandardSchemaV1(IssueSchema),
})

export const getReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LabelSchema)),
})

export const putReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IssueLabelsOptionSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(LabelSchema)),
})

export const postReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IssueLabelsOptionSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(LabelSchema)),
})

export const deleteReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteReposOwnerRepoIssuesIndexLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const putReposOwnerRepoIssuesIndexLockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(LockIssueOptionSchema),
})

export const deleteReposOwnerRepoIssuesIndexLockHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postReposOwnerRepoIssuesIndexPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteReposOwnerRepoIssuesIndexPinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoIssuesIndexPinPositionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      position: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getReposOwnerRepoIssuesIndexReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReactionSchema)),
})

export const postReposOwnerRepoIssuesIndexReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditReactionOptionSchema),
  response: Schema.toStandardSchemaV1(ReactionSchema),
})

export const deleteReposOwnerRepoIssuesIndexReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditReactionOptionSchema),
})

export const deleteReposOwnerRepoIssuesIndexStopwatchDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postReposOwnerRepoIssuesIndexStopwatchStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postReposOwnerRepoIssuesIndexStopwatchStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getReposOwnerRepoIssuesIndexSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getReposOwnerRepoIssuesIndexSubscriptionsCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WatchInfoSchema),
})

export const putReposOwnerRepoIssuesIndexSubscriptionsUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user: Schema.String,
    }),
  ),
})

export const deleteReposOwnerRepoIssuesIndexSubscriptionsUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      user: Schema.String,
    }),
  ),
})

export const getReposOwnerRepoIssuesIndexTimelineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TimelineCommentSchema)),
})

export const getReposOwnerRepoIssuesIndexTimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TrackedTimeSchema)),
})

export const postReposOwnerRepoIssuesIndexTimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddTimeOptionSchema),
  response: Schema.toStandardSchemaV1(TrackedTimeSchema),
})

export const deleteReposOwnerRepoIssuesIndexTimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteReposOwnerRepoIssuesIndexTimesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getReposOwnerRepoKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      fingerprint: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DeployKeySchema)),
})

export const postReposOwnerRepoKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateKeyOptionSchema),
  response: Schema.toStandardSchemaV1(DeployKeySchema),
})

export const postReposOwnerRepoKeysTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateDeployKeyTokenOptionSchema),
  response: Schema.toStandardSchemaV1(DeployKeySchema),
})

export const getReposOwnerRepoKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeployKeySchema),
})

export const deleteReposOwnerRepoKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getReposOwnerRepoLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LabelSchema)),
})

export const postReposOwnerRepoLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateLabelOptionSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const getReposOwnerRepoLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const deleteReposOwnerRepoLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
  ),
})

export const patchReposOwnerRepoLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(EditLabelOptionSchema),
  response: Schema.toStandardSchemaV1(LabelSchema),
})

export const getReposOwnerRepoLanguagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export const getReposOwnerRepoLicensesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getReposOwnerRepoMediaFilepathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
})

export const getReposOwnerRepoMergeQueueBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MergeQueueEntrySchema)),
})

export const deleteReposOwnerRepoMergeQueueBranchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
  ),
})

export const postReposOwnerRepoMergeUpstreamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(MergeUpstreamRequestSchema),
  response: Schema.toStandardSchemaV1(MergeUpstreamResponseSchema),
})

export const getReposOwnerRepoMilestonesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MilestoneSchema)),
})

export const postReposOwnerRepoMilestonesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateMilestoneOptionSchema),
  response: Schema.toStandardSchemaV1(MilestoneSchema),
})

export const getReposOwnerRepoMilestonesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(MilestoneSchema),
})

export const deleteReposOwnerRepoMilestonesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
  ),
})

export const patchReposOwnerRepoMilestonesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(EditMilestoneOptionSchema),
  response: Schema.toStandardSchemaV1(MilestoneSchema),
})

export const postReposOwnerRepoMirrorSyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const getReposOwnerRepoNewPinAllowedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(NewIssuePinsAllowedSchema),
})

export const getReposOwnerRepoNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'status-types': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'subject-type': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['issue', 'pull', 'commit', 'repository']))),
        ),
      ),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationThreadSchema)),
})

export const putReposOwnerRepoNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.optionalKey(Schema.String),
      'status-types': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'to-status': Schema.optionalKey(Schema.String),
      last_read_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationThreadSchema)),
})

export const getReposOwnerRepoProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.Literals(['open', 'closed', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('open')),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)),
})

export const postReposOwnerRepoProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateProjectOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getReposOwnerRepoProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const deleteReposOwnerRepoProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditProjectOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getReposOwnerRepoProjectsIdColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectColumnSchema)),
})

export const postReposOwnerRepoProjectsIdColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateProjectColumnOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectColumnSchema),
})

export const postReposOwnerRepoProjectsIdColumnsMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MoveProjectColumnsOptionSchema),
})

export const getReposOwnerRepoProjectsIdColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectColumnSchema),
})

export const deleteReposOwnerRepoProjectsIdColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoProjectsIdColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditProjectColumnOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectColumnSchema),
})

export const postReposOwnerRepoProjectsIdColumnsColumnIdDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getReposOwnerRepoProjectsIdColumnsColumnIdIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IssueSchema)),
})

export const postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      issue_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      issue_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postReposOwnerRepoProjectsIdIssuesIssueIdMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      issue_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MoveProjectIssueOptionSchema),
})

export const getReposOwnerRepoProjectsIdWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectWorkflowSchema)),
})

export const postReposOwnerRepoProjectsIdWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateProjectWorkflowOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectWorkflowSchema),
})

export const getReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      workflow_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectWorkflowSchema),
})

export const deleteReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      workflow_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      workflow_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditProjectWorkflowOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectWorkflowSchema),
})

export const getReposOwnerRepoPullsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      base_branch: Schema.optionalKey(Schema.String),
      state: Schema.Literals(['open', 'closed', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('open')),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'oldest',
          'recentupdate',
          'recentclose',
          'leastupdate',
          'mostcomment',
          'leastcomment',
          'priority',
        ]),
      ),
      milestone: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      labels: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.BigIntFromString.check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
            ),
          ),
        ),
      ),
      poster: Schema.optionalKey(Schema.String),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PullRequestSchema)),
})

export const postReposOwnerRepoPullsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreatePullRequestOptionSchema),
  response: Schema.toStandardSchemaV1(PullRequestSchema),
})

export const postReposOwnerRepoPullsCommentsIdResolveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postReposOwnerRepoPullsCommentsIdUnresolveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getReposOwnerRepoPullsPinnedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(PullRequestSchema)),
})

export const getReposOwnerRepoPullsBaseHeadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      base: Schema.String,
      head: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(PullRequestSchema),
})

export const getReposOwnerRepoPullsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PullRequestSchema),
})

export const patchReposOwnerRepoPullsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditPullRequestOptionSchema),
  response: Schema.toStandardSchemaV1(PullRequestSchema),
})

export const getReposOwnerRepoPullsIndexDiffTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      diffType: Schema.Literals(['diff', 'patch']),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      binary: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postReposOwnerRepoPullsIndexCommentsIdRepliesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreatePullReviewCommentReplyOptionsSchema),
  response: Schema.toStandardSchemaV1(PullReviewCommentSchema),
})

export const getReposOwnerRepoPullsIndexCommitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      verification: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      files: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommitSchema)),
})

export const getReposOwnerRepoPullsIndexFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'skip-to': Schema.optionalKey(Schema.String),
      whitespace: Schema.optionalKey(
        Schema.Literals(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all']),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ChangedFileSchema)),
})

export const getReposOwnerRepoPullsIndexMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postReposOwnerRepoPullsIndexMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MergePullRequestOptionSchema),
})

export const deleteReposOwnerRepoPullsIndexMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getReposOwnerRepoPullsIndexMergeQueueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MergeQueueEntrySchema),
})

export const postReposOwnerRepoPullsIndexMergeQueueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(AddToMergeQueueOptionSchema),
  response: Schema.toStandardSchemaV1(MergeQueueEntrySchema),
})

export const deleteReposOwnerRepoPullsIndexMergeQueueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postReposOwnerRepoPullsIndexRequestedReviewersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PullReviewRequestOptionsSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(PullReviewSchema)),
})

export const deleteReposOwnerRepoPullsIndexRequestedReviewersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PullReviewRequestOptionsSchema),
})

export const getReposOwnerRepoPullsIndexReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PullReviewSchema)),
})

export const postReposOwnerRepoPullsIndexReviewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreatePullReviewOptionsSchema),
  response: Schema.toStandardSchemaV1(PullReviewSchema),
})

export const getReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PullReviewSchema),
})

export const putReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdatePullReviewOptionsSchema),
  response: Schema.toStandardSchemaV1(PullReviewSchema),
})

export const postReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubmitPullReviewOptionsSchema),
  response: Schema.toStandardSchemaV1(PullReviewSchema),
})

export const deleteReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getReposOwnerRepoPullsIndexReviewsIdCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PullReviewCommentSchema)),
})

export const postReposOwnerRepoPullsIndexReviewsIdDismissalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(DismissPullReviewOptionsSchema),
  response: Schema.toStandardSchemaV1(PullReviewSchema),
})

export const postReposOwnerRepoPullsIndexReviewsIdUndismissalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PullReviewSchema),
})

export const postReposOwnerRepoPullsIndexUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      index: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ style: Schema.optionalKey(Schema.Literals(['merge', 'rebase'])) }),
  ),
})

export const getReposOwnerRepoPushMirrorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PushMirrorSchema)),
})

export const postReposOwnerRepoPushMirrorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreatePushMirrorOptionSchema),
  response: Schema.toStandardSchemaV1(PushMirrorSchema),
})

export const postReposOwnerRepoPushMirrorsSyncHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const getReposOwnerRepoPushMirrorsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PushMirrorSchema),
})

export const deleteReposOwnerRepoPushMirrorsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
  ),
})

export const getReposOwnerRepoRawFilepathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, filepath: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ref: Schema.optionalKey(Schema.String) })),
})

export const getReposOwnerRepoReleasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      draft: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'pre-release': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      tag_filter: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ReleaseSchema)),
})

export const postReposOwnerRepoReleasesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateReleaseOptionSchema),
  response: Schema.toStandardSchemaV1(ReleaseSchema),
})

export const getReposOwnerRepoReleasesLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(ReleaseSchema),
})

export const getReposOwnerRepoReleasesTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ReleaseSchema),
})

export const deleteReposOwnerRepoReleasesTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
  ),
})

export const getReposOwnerRepoReleasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ReleaseSchema),
})

export const deleteReposOwnerRepoReleasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoReleasesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditReleaseOptionSchema),
  response: Schema.toStandardSchemaV1(ReleaseSchema),
})

export const getReposOwnerRepoReleasesIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)),
})

export const postReposOwnerRepoReleasesIdAssetsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachment: Schema.optionalKey(
        Schema.instanceOf(File).annotate({ description: 'attachment to upload' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const getReposOwnerRepoReleasesIdAssetsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      attachment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const deleteReposOwnerRepoReleasesIdAssetsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      attachment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchReposOwnerRepoReleasesIdAssetsAttachmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      attachment_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditAttachmentOptionsSchema),
  response: Schema.toStandardSchemaV1(AttachmentSchema),
})

export const getReposOwnerRepoReviewersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getReposOwnerRepoSigningKeyGpgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const getReposOwnerRepoSigningKeyPubHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const getReposOwnerRepoStargazersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getReposOwnerRepoStatusesShaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(
        Schema.Literals(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex']),
      ),
      state: Schema.optionalKey(
        Schema.Literals(['pending', 'success', 'error', 'failure', 'warning']),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CommitStatusSchema)),
})

export const postReposOwnerRepoStatusesShaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateStatusOptionSchema),
  response: Schema.toStandardSchemaV1(CommitStatusSchema),
})

export const getReposOwnerRepoSubscribersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getReposOwnerRepoSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(WatchInfoSchema),
})

export const putReposOwnerRepoSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(WatchInfoSchema),
})

export const deleteReposOwnerRepoSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const getReposOwnerRepoTagProtectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TagProtectionSchema)),
})

export const postReposOwnerRepoTagProtectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateTagProtectionOptionSchema),
  response: Schema.toStandardSchemaV1(TagProtectionSchema),
})

export const getReposOwnerRepoTagProtectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagProtectionSchema),
})

export const deleteReposOwnerRepoTagProtectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const patchReposOwnerRepoTagProtectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      owner: Schema.String,
      repo: Schema.String,
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditTagProtectionOptionSchema),
  response: Schema.toStandardSchemaV1(TagProtectionSchema),
})

export const getReposOwnerRepoTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TagSchema)),
})

export const postReposOwnerRepoTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateTagOptionSchema),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const getReposOwnerRepoTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TagSchema),
})

export const deleteReposOwnerRepoTagsTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
  ),
})

export const getReposOwnerRepoTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getReposOwnerRepoTeamsTeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, team: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const putReposOwnerRepoTeamsTeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, team: Schema.String }),
  ),
})

export const deleteReposOwnerRepoTeamsTeamHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, team: Schema.String }),
  ),
})

export const getReposOwnerRepoTimesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      user: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TrackedTimeSchema)),
})

export const getReposOwnerRepoTimesUserHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, user: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TrackedTimeSchema)),
})

export const getReposOwnerRepoTopicsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TopicNameSchema),
})

export const putReposOwnerRepoTopicsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(RepoTopicOptionsSchema),
})

export const putReposOwnerRepoTopicsTopicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, topic: Schema.String }),
  ),
})

export const deleteReposOwnerRepoTopicsTopicHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, topic: Schema.String }),
  ),
})

export const postReposOwnerRepoTransferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(TransferRepoOptionSchema),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const postReposOwnerRepoTransferAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const postReposOwnerRepoTransferRejectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const postReposOwnerRepoWikiNewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateWikiPageOptionsSchema),
  response: Schema.toStandardSchemaV1(WikiPageSchema),
})

export const getReposOwnerRepoWikiPagePageNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, pageName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(WikiPageSchema),
})

export const deleteReposOwnerRepoWikiPagePageNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, pageName: Schema.String }),
  ),
})

export const patchReposOwnerRepoWikiPagePageNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, pageName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateWikiPageOptionsSchema),
  response: Schema.toStandardSchemaV1(WikiPageSchema),
})

export const getReposOwnerRepoWikiPagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(WikiPageMetaDataSchema)),
})

export const getReposOwnerRepoWikiRevisionsPageNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ owner: Schema.String, repo: Schema.String, pageName: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WikiCommitListSchema),
})

export const postReposTemplateOwnerTemplateRepoGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ template_owner: Schema.String, template_repo: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(GenerateRepoOptionSchema),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const getRepositoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const getSearchCodeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CodeSearchResultsSchema),
})

export const getSettingsApiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GeneralAPISettingsSchema),
})

export const getSettingsAttachmentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GeneralAttachmentSettingsSchema),
})

export const getSettingsRepositoryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GeneralRepoSettingsSchema),
})

export const getSettingsUiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GeneralUISettingsSchema),
})

export const getSigningKeyGpgHandler = defineHandler({})

export const getSigningKeyPubHandler = defineHandler({})

export const getTeamsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const deleteTeamsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchTeamsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditTeamOptionSchema),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const getTeamsIdActivitiesFeedsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)),
})

export const getTeamsIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getTeamsIdMembersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      username: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putTeamsIdMembersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      username: Schema.String,
    }),
  ),
})

export const deleteTeamsIdMembersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      username: Schema.String,
    }),
  ),
})

export const getTeamsIdReposHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)),
})

export const getTeamsIdReposOrgRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      org: Schema.String,
      repo: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const putTeamsIdReposOrgRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      org: Schema.String,
      repo: Schema.String,
    }),
  ),
})

export const deleteTeamsIdReposOrgRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      org: Schema.String,
      repo: Schema.String,
    }),
  ),
})

export const getTokenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CurrentAccessTokenSchema),
})

export const deleteTokenHandler = defineHandler({})

export const getTopicsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TopicListResponseSchema),
})

export const getUserHandler = defineHandler({ response: Schema.toStandardSchemaV1(UserSchema) })

export const getUserActionsJobsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      order: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema),
})

export const getUserActionsRunnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionRunnersResponseSchema),
})

export const postUserActionsRunnersRegistrationTokenHandler = defineHandler({})

export const getUserActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ActionRunnerSchema),
})

export const deleteUserActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String })),
})

export const patchUserActionsRunnersRunnerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runner_id: Schema.String })),
  json: Schema.toStandardSchemaV1(EditActionRunnerOptionSchema),
  response: Schema.toStandardSchemaV1(ActionRunnerSchema),
})

export const getUserActionsRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      event: Schema.optionalKey(Schema.String),
      branch: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      actor: Schema.optionalKey(Schema.String),
      head_sha: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActionWorkflowRunsResponseSchema),
})

export const putUserActionsSecretsSecretnameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ secretname: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateOrUpdateSecretOptionSchema),
})

export const deleteUserActionsSecretsSecretnameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ secretname: Schema.String })),
})

export const getUserActionsVariablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActionVariableSchema)),
})

export const getUserActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String })),
  response: Schema.toStandardSchemaV1(ActionVariableSchema),
})

export const putUserActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateVariableOptionSchema),
})

export const postUserActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateVariableOptionSchema),
})

export const deleteUserActionsVariablesVariablenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ variablename: Schema.String })),
})

export const getUserApplicationsOauth2Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OAuth2ApplicationSchema)),
})

export const postUserApplicationsOauth2Handler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateOAuth2ApplicationOptionsSchema),
  response: Schema.toStandardSchemaV1(OAuth2ApplicationSchema),
})

export const getUserApplicationsOauth2IdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OAuth2ApplicationSchema),
})

export const deleteUserApplicationsOauth2IdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchUserApplicationsOauth2IdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateOAuth2ApplicationOptionsSchema),
  response: Schema.toStandardSchemaV1(OAuth2ApplicationSchema),
})

export const postUserAvatarHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateUserAvatarOptionSchema),
})

export const deleteUserAvatarHandler = defineHandler({})

export const getUserBlocksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getUserBlocksUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
})

export const putUserBlocksUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ note: Schema.optionalKey(Schema.String) })),
})

export const deleteUserBlocksUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
})

export const getUserEmailsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(EmailSchema)),
})

export const postUserEmailsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateEmailOptionSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(EmailSchema)),
})

export const deleteUserEmailsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteEmailOptionSchema),
})

export const getUserFollowersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getUserFollowingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getUserFollowingUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
})

export const putUserFollowingUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
})

export const deleteUserFollowingUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
})

export const getUserGpgKeyTokenHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const postUserGpgKeyVerifyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(GPGKeySchema),
})

export const getUserGpgKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GPGKeySchema)),
})

export const postUserGpgKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateGPGKeyOptionSchema),
  response: Schema.toStandardSchemaV1(GPGKeySchema),
})

export const getUserGpgKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GPGKeySchema),
})

export const deleteUserGpgKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getUserHooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(HookSchema)),
})

export const postUserHooksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateHookOptionSchema),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const getUserHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const deleteUserHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchUserHooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditHookOptionSchema),
  response: Schema.toStandardSchemaV1(HookSchema),
})

export const getUserKeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fingerprint: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PublicKeySchema)),
})

export const postUserKeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateKeyOptionSchema),
  response: Schema.toStandardSchemaV1(PublicKeySchema),
})

export const getUserKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicKeySchema),
})

export const deleteUserKeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getUserOrgsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)),
})

export const getUserProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.Literals(['open', 'closed', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('open')),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)),
})

export const postUserProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateProjectOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getUserProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const deleteUserProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchUserProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditProjectOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const getUserProjectsIdColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectColumnSchema)),
})

export const postUserProjectsIdColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateProjectColumnOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectColumnSchema),
})

export const postUserProjectsIdColumnsMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MoveProjectColumnsOptionSchema),
})

export const getUserProjectsIdColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectColumnSchema),
})

export const deleteUserProjectsIdColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchUserProjectsIdColumnsColumnIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditProjectColumnOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectColumnSchema),
})

export const postUserProjectsIdColumnsColumnIdDefaultHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const getUserProjectsIdColumnsColumnIdIssuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IssueSchema)),
})

export const postUserProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      issue_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const deleteUserProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      column_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      issue_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const postUserProjectsIdIssuesIssueIdMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      issue_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(MoveProjectIssueOptionSchema),
})

export const getUserProjectsIdWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectWorkflowSchema)),
})

export const postUserProjectsIdWorkflowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(CreateProjectWorkflowOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectWorkflowSchema),
})

export const getUserProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      workflow_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectWorkflowSchema),
})

export const deleteUserProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      workflow_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
})

export const patchUserProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
      workflow_id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EditProjectWorkflowOptionSchema),
  response: Schema.toStandardSchemaV1(ProjectWorkflowSchema),
})

export const getUserReposHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)),
})

export const postUserReposHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateRepoOptionSchema),
  response: Schema.toStandardSchemaV1(RepositorySchema),
})

export const getUserSettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserSettingsSchema),
})

export const patchUserSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserSettingsOptionsSchema),
  response: Schema.toStandardSchemaV1(UserSettingsSchema),
})

export const getUserStarredHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)),
})

export const getUserStarredOwnerRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const putUserStarredOwnerRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const deleteUserStarredOwnerRepoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })),
})

export const getUserStopwatchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(StopWatchSchema)),
})

export const getUserSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)),
})

export const getUserTeamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getUserTimesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      before: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TrackedTimeSchema)),
})

export const getUsersSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      uid: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(UserSchema)),
      ok: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersUsernameActivitiesFeedsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'only-performed-by': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)),
})

export const getUsersUsernameFollowersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getUsersUsernameFollowingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const getUsersUsernameFollowingTargetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, target: Schema.String }),
  ),
})

export const getUsersUsernameGpgKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GPGKeySchema)),
})

export const getUsersUsernameHeatmapHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(UserHeatmapDataSchema)),
})

export const getUsersUsernameKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fingerprint: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PublicKeySchema)),
})

export const getUsersUsernameOrgsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)),
})

export const getUsersUsernameOrgsOrgPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String, org: Schema.String })),
  response: Schema.toStandardSchemaV1(OrganizationPermissionsSchema),
})

export const getUsersUsernameProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      state: Schema.Literals(['open', 'closed', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('open')),
      ),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)),
})

export const getUsersUsernameReposHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)),
})

export const getUsersUsernameStarredHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)),
})

export const getUsersUsernameSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)),
})

export const getUsersUsernameTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)),
})

export const postUsersUsernameTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateAccessTokenOptionSchema),
  response: Schema.toStandardSchemaV1(AccessTokenSchema),
})

export const deleteUsersUsernameTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String, token: Schema.String }),
  ),
})

export const getVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServerVersionSchema),
})
