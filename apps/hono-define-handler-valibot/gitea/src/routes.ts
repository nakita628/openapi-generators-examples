import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const APIErrorSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Message contains the error description')),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL contains the documentation URL for this error'),
      ),
    }),
  ),
  v.description('APIError is an api error with a message'),
)

export type APIError = v.InferOutput<typeof APIErrorSchema>

export const AccessLevelNameSchema = v.picklist(['none', 'read', 'write', 'admin', 'owner'])

export type AccessLevelName = v.InferOutput<typeof AccessLevelNameSchema>

export const AccessTokenSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the token was created'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unique identifier of the access token'),
    ),
    last_used_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the token was last used'),
    ),
    name: v.pipe(v.string(), v.description('The name of the access token')),
    scopes: v.pipe(v.array(v.string()), v.description('The scopes granted to this access token')),
    sha1: v.pipe(v.string(), v.description('The SHA1 hash of the access token')),
    token_last_eight: v.pipe(v.string(), v.description('The last eight characters of the token')),
  }),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const UserTypeStringSchema = v.picklist(['User', 'Organization', 'Bot'])

export type UserTypeString = v.InferOutput<typeof UserTypeStringSchema>

export const VisibilityStringSchema = v.picklist(['public', 'limited', 'private'])

export type VisibilityString = v.InferOutput<typeof VisibilityStringSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(v.boolean(), v.description('Is user active')),
      avatar_url: v.pipe(v.pipe(v.string(), v.url()), v.description("URL to the user's avatar")),
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      description: v.pipe(v.string(), v.description("the user's description")),
      email: v.pipe(v.string(), v.email()),
      followers_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('user counts'),
      ),
      following_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      full_name: v.pipe(v.string(), v.description("the user's full name")),
      html_url: v.pipe(v.pipe(v.string(), v.url()), v.description("URL to the user's gitea page")),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("the user's id"),
      ),
      is_admin: v.pipe(v.boolean(), v.description('Is the user an administrator')),
      language: v.pipe(v.string(), v.description('User locale')),
      last_login: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      location: v.pipe(v.string(), v.description("the user's location")),
      login: v.pipe(v.string(), v.description('login of the user, same as `username`')),
      login_name: v.pipe(
        v.string(),
        v.description(
          'identifier of the user, provided by the external authenticator (if configured)',
        ),
      ),
      prohibit_login: v.pipe(v.boolean(), v.description('Is user login prohibited')),
      restricted: v.pipe(v.boolean(), v.description('Is user restricted')),
      source_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("The ID of the user's Authentication Source"),
      ),
      starred_repos_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      type: v.pipe(UserTypeStringSchema, v.description('the user type')),
      visibility: v.pipe(
        VisibilityStringSchema,
        v.description('User visibility level option: public, limited, private'),
      ),
      website: v.pipe(v.string(), v.description("the user's website")),
    }),
  ),
  v.description('User represents a user'),
)

export type User = v.InferOutput<typeof UserSchema>

export const ExternalTrackerSchema = v.pipe(
  v.partial(
    v.object({
      external_tracker_format: v.pipe(
        v.string(),
        v.description(
          'External Issue Tracker URL Format. Use the placeholders {user}, {repo} and {index} for the username, repository name and issue index.',
        ),
      ),
      external_tracker_regexp_pattern: v.pipe(
        v.string(),
        v.description('External Issue Tracker issue regular expression'),
      ),
      external_tracker_style: v.pipe(
        v.string(),
        v.description(
          'External Issue Tracker Number Format, either `numeric`, `alphanumeric`, or `regexp`',
        ),
      ),
      external_tracker_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL of external issue tracker.'),
      ),
    }),
  ),
  v.description('ExternalTracker represents settings for external tracker'),
)

export type ExternalTracker = v.InferOutput<typeof ExternalTrackerSchema>

export const ExternalWikiSchema = v.pipe(
  v.partial(
    v.object({
      external_wiki_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL of external wiki.'),
      ),
    }),
  ),
  v.description('ExternalWiki represents setting for external wiki'),
)

export type ExternalWiki = v.InferOutput<typeof ExternalWikiSchema>

export const InternalTrackerSchema = v.pipe(
  v.partial(
    v.object({
      allow_only_contributors_to_track_time: v.pipe(
        v.boolean(),
        v.description('Let only contributors track time (Built-in issue tracker)'),
      ),
      creation_restriction: v.pipe(
        v.string(),
        v.description(
          'who is allowed to create issues: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
        ),
      ),
      enable_issue_dependencies: v.pipe(
        v.boolean(),
        v.description('Enable dependencies for issues and pull requests (Built-in issue tracker)'),
      ),
      enable_time_tracker: v.pipe(
        v.boolean(),
        v.description('Enable time tracking (Built-in issue tracker)'),
      ),
    }),
  ),
  v.description('InternalTracker represents settings for internal tracker'),
)

export type InternalTracker = v.InferOutput<typeof InternalTrackerSchema>

export const ObjectFormatNameSchema = v.picklist(['sha1', 'sha256'])

export type ObjectFormatName = v.InferOutput<typeof ObjectFormatNameSchema>

export const PermissionSchema = v.pipe(
  v.partial(v.object({ admin: v.boolean(), pull: v.boolean(), push: v.boolean() })),
  v.description('Permission represents a set of permissions'),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const OrganizationSchema = v.pipe(
  v.partial(
    v.object({
      avatar_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("The URL of the organization's avatar"),
      ),
      description: v.pipe(v.string(), v.description('The description of the organization')),
      email: v.pipe(v.string(), v.description('The email address of the organization')),
      full_name: v.pipe(v.string(), v.description('The full display name of the organization')),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the organization'),
      ),
      location: v.pipe(v.string(), v.description('The location of the organization')),
      name: v.pipe(v.string(), v.description('The name of the organization')),
      repo_admin_change_team_access: v.pipe(
        v.boolean(),
        v.description('Whether repository administrators can change team access'),
      ),
      username: v.pipe(
        v.string(),
        v.description('username of the organization\ndeprecated'),
        v.metadata({ deprecated: true }),
      ),
      visibility: v.pipe(
        VisibilityStringSchema,
        v.description('The visibility level of the organization (public, limited, private)'),
      ),
      website: v.pipe(v.string(), v.description('The website URL of the organization')),
    }),
  ),
  v.description('Organization represents an organization'),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const TeamVisibilitySchema = v.picklist(['public', 'limited', 'private'])

export type TeamVisibility = v.InferOutput<typeof TeamVisibilitySchema>

export const TeamSchema = v.pipe(
  v.partial(
    v.object({
      can_create_org_repo: v.pipe(
        v.boolean(),
        v.description('Whether the team can create repositories in the organization'),
      ),
      description: v.pipe(v.string(), v.description('The description of the team')),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the team'),
      ),
      includes_all_repositories: v.pipe(
        v.boolean(),
        v.description('Whether the team has access to all repositories in the organization'),
      ),
      name: v.pipe(v.string(), v.description('The name of the team')),
      organization: OrganizationSchema,
      permission: AccessLevelNameSchema,
      units: v.pipe(
        v.array(v.string()),
        v.description(
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        ),
        v.metadata({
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
      units_map: v.pipe(
        v.record(v.string(), v.string()),
        v.metadata({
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
      visibility: v.pipe(
        TeamVisibilitySchema,
        v.description(
          'Team visibility within the organization. "private" teams are only\nlistable by members and org owners; "limited" teams are listable by\nany organization member; "public" teams are listable by any signed-in\nuser.',
        ),
      ),
    }),
  ),
  v.description('Team represents a team in an organization'),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const RepoTransferSchema = v.pipe(
  v.partial(v.object({ doer: UserSchema, recipient: UserSchema, teams: v.array(TeamSchema) })),
  v.description('RepoTransfer represents a pending repo transfer'),
)

export type RepoTransfer = v.InferOutput<typeof RepoTransferSchema>

type RepositoryType = {
  allow_fast_forward_only_merge?: boolean | undefined
  allow_manual_merge?: boolean | undefined
  allow_merge_commits?: boolean | undefined
  allow_merge_update?: boolean | undefined
  allow_rebase?: boolean | undefined
  allow_rebase_explicit?: boolean | undefined
  allow_rebase_update?: boolean | undefined
  allow_squash_merge?: boolean | undefined
  archived?: boolean | undefined
  archived_at?: string | undefined
  autodetect_manual_merge?: boolean | undefined
  avatar_url?: string | undefined
  branch_count?: number | undefined
  clone_url?: string | undefined
  created_at?: string | undefined
  default_allow_maintainer_edit?: boolean | undefined
  default_branch?: string | undefined
  default_delete_branch_after_merge?: boolean | undefined
  default_merge_style?: string | undefined
  default_target_branch?: string | undefined
  default_update_style?: string | undefined
  description?: string | undefined
  empty?: boolean | undefined
  external_tracker?: v.InferOutput<typeof ExternalTrackerSchema> | undefined
  external_wiki?: v.InferOutput<typeof ExternalWikiSchema> | undefined
  fork?: boolean | undefined
  forks_count?: number | undefined
  full_name?: string | undefined
  has_actions?: boolean | undefined
  has_code?: boolean | undefined
  has_issues?: boolean | undefined
  has_packages?: boolean | undefined
  has_projects?: boolean | undefined
  has_pull_requests?: boolean | undefined
  has_releases?: boolean | undefined
  has_wiki?: boolean | undefined
  html_url?: string | undefined
  id?: number | undefined
  ignore_whitespace_conflicts?: boolean | undefined
  internal?: boolean | undefined
  internal_tracker?: v.InferOutput<typeof InternalTrackerSchema> | undefined
  issues_creation_restriction?: string | undefined
  language?: string | undefined
  languages_url?: string | undefined
  licenses?: string[] | undefined
  link?: string | undefined
  mirror?: boolean | undefined
  mirror_interval?: string | undefined
  mirror_last_sync_at?: string | undefined
  mirror_updated?: string | undefined
  name?: string | undefined
  object_format_name?: v.InferOutput<typeof ObjectFormatNameSchema> | undefined
  open_issues_count?: number | undefined
  open_pr_counter?: number | undefined
  original_url?: string | undefined
  owner?: v.InferOutput<typeof UserSchema> | undefined
  parent?: RepositoryType | undefined
  permissions?: v.InferOutput<typeof PermissionSchema> | undefined
  private?: boolean | undefined
  projects_mode?: string | undefined
  pull_requests_creation_restriction?: string | undefined
  release_counter?: number | undefined
  repo_transfer?: v.InferOutput<typeof RepoTransferSchema> | undefined
  size?: number | undefined
  squash_merge_commit_message?: string | undefined
  ssh_url?: string | undefined
  stars_count?: number | undefined
  template?: boolean | undefined
  topics?: string[] | undefined
  updated_at?: string | undefined
  url?: string | undefined
  watchers_count?: number | undefined
  website?: string | undefined
}

export const RepositorySchema: v.GenericSchema<RepositoryType> = v.pipe(
  v.partial(
    v.object({
      allow_fast_forward_only_merge: v.boolean(),
      allow_manual_merge: v.boolean(),
      allow_merge_commits: v.boolean(),
      allow_merge_update: v.boolean(),
      allow_rebase: v.boolean(),
      allow_rebase_explicit: v.boolean(),
      allow_rebase_update: v.boolean(),
      allow_squash_merge: v.boolean(),
      archived: v.boolean(),
      archived_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      autodetect_manual_merge: v.boolean(),
      avatar_url: v.pipe(v.string(), v.url()),
      branch_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      clone_url: v.pipe(v.string(), v.url()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      default_allow_maintainer_edit: v.boolean(),
      default_branch: v.string(),
      default_delete_branch_after_merge: v.boolean(),
      default_merge_style: v.string(),
      default_target_branch: v.string(),
      default_update_style: v.string(),
      description: v.string(),
      empty: v.boolean(),
      external_tracker: ExternalTrackerSchema,
      external_wiki: ExternalWikiSchema,
      fork: v.boolean(),
      forks_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      full_name: v.string(),
      has_actions: v.boolean(),
      has_code: v.boolean(),
      has_issues: v.boolean(),
      has_packages: v.boolean(),
      has_projects: v.boolean(),
      has_pull_requests: v.boolean(),
      has_releases: v.boolean(),
      has_wiki: v.boolean(),
      html_url: v.pipe(v.string(), v.url()),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      ignore_whitespace_conflicts: v.boolean(),
      internal: v.boolean(),
      internal_tracker: InternalTrackerSchema,
      issues_creation_restriction: v.pipe(
        v.string(),
        v.description('who is allowed to create issues: "reader", "member" or "writer"'),
      ),
      language: v.string(),
      languages_url: v.pipe(v.string(), v.url()),
      licenses: v.array(v.string()),
      link: v.string(),
      mirror: v.boolean(),
      mirror_interval: v.string(),
      mirror_last_sync_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      mirror_updated: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      name: v.string(),
      object_format_name: v.pipe(
        ObjectFormatNameSchema,
        v.description('ObjectFormatName of the underlying git repository'),
      ),
      open_issues_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      open_pr_counter: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      original_url: v.pipe(v.string(), v.url()),
      owner: UserSchema,
      parent: v.lazy(() => RepositorySchema),
      permissions: PermissionSchema,
      private: v.boolean(),
      projects_mode: v.string(),
      pull_requests_creation_restriction: v.pipe(
        v.string(),
        v.description('who is allowed to create pull requests: "reader", "member" or "writer"'),
      ),
      release_counter: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      repo_transfer: RepoTransferSchema,
      size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      squash_merge_commit_message: v.string(),
      ssh_url: v.pipe(v.string(), v.url()),
      stars_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      template: v.boolean(),
      topics: v.array(v.string()),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.pipe(v.string(), v.url()),
      watchers_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      website: v.string(),
    }),
  ),
  v.description('Repository represents a repository'),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const PullRequestMinimalHeadRepoSchema = v.partial(
  v.object({
    id: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
    url: v.pipe(v.string(), v.url()),
  }),
)

export type PullRequestMinimalHeadRepo = v.InferOutput<typeof PullRequestMinimalHeadRepoSchema>

export const PullRequestMinimalHeadSchema = v.partial(
  v.object({ ref: v.string(), repo: PullRequestMinimalHeadRepoSchema, sha: v.string() }),
)

export type PullRequestMinimalHead = v.InferOutput<typeof PullRequestMinimalHeadSchema>

export const PullRequestMinimalSchema = v.pipe(
  v.partial(
    v.object({
      base: PullRequestMinimalHeadSchema,
      head: PullRequestMinimalHeadSchema,
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      number: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      url: v.pipe(v.string(), v.url()),
    }),
  ),
  v.description(
    'PullRequestMinimal is the minimal information about a pull request, as\nreturned in the `pull_requests` field of a workflow run.',
  ),
)

export type PullRequestMinimal = v.InferOutput<typeof PullRequestMinimalSchema>

export const ActionWorkflowRunSchema = v.pipe(
  v.partial(
    v.object({
      actor: UserSchema,
      artifacts_url: v.pipe(v.string(), v.url()),
      cancel_url: v.pipe(v.string(), v.url()),
      completed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      conclusion: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      display_title: v.string(),
      event: v.string(),
      head_branch: v.string(),
      head_repository: RepositorySchema,
      head_sha: v.string(),
      html_url: v.pipe(v.string(), v.url()),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      jobs_url: v.pipe(v.string(), v.url()),
      logs_url: v.pipe(v.string(), v.url()),
      path: v.string(),
      previous_attempt_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'PreviousAttemptURL is the API URL of the previous attempt of this run, e.g. ".../actions/runs/{run_id}/attempts/{attempt-1}".\nIt is set only when the current attempt is > 1 (i.e. a rerun). For the first attempt, or for legacy runs that pre-date ActionRunAttempt, it is null.',
        ),
      ),
      pull_requests: v.array(PullRequestMinimalSchema),
      repository: RepositorySchema,
      repository_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      rerun_url: v.pipe(v.string(), v.url()),
      run_attempt: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'RunAttempt is 1-based for runs created after ActionRunAttempt was introduced.\nA value of 0 is a legacy-only sentinel for runs created before attempts existed\nand indicates no corresponding /attempts/{n} resource is available.',
        ),
      ),
      run_number: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.string(),
      trigger_actor: UserSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.pipe(v.string(), v.url()),
    }),
  ),
  v.description('ActionWorkflowRun represents a WorkflowRun'),
)

export type ActionWorkflowRun = v.InferOutput<typeof ActionWorkflowRunSchema>

export const ActionArtifactSchema = v.pipe(
  v.partial(
    v.object({
      archive_download_url: v.pipe(v.string(), v.url()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      expired: v.boolean(),
      expires_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      size_in_bytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.pipe(v.string(), v.url()),
      workflow_run: ActionWorkflowRunSchema,
    }),
  ),
  v.description('ActionArtifact represents a ActionArtifact'),
)

export type ActionArtifact = v.InferOutput<typeof ActionArtifactSchema>

export const ActionArtifactsResponseSchema = v.pipe(
  v.partial(
    v.object({
      artifacts: v.array(ActionArtifactSchema),
      total_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('ActionArtifactsResponse returns ActionArtifacts'),
)

export type ActionArtifactsResponse = v.InferOutput<typeof ActionArtifactsResponseSchema>

export const ActionRunnerLabelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      type: v.string(),
    }),
  ),
  v.description('ActionRunnerLabel represents a Runner Label'),
)

export type ActionRunnerLabel = v.InferOutput<typeof ActionRunnerLabelSchema>

export const ActionRunnerSchema = v.pipe(
  v.partial(
    v.object({
      busy: v.boolean(),
      disabled: v.boolean(),
      ephemeral: v.boolean(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      labels: v.array(ActionRunnerLabelSchema),
      name: v.string(),
      status: v.string(),
    }),
  ),
  v.description('ActionRunner represents a Runner'),
)

export type ActionRunner = v.InferOutput<typeof ActionRunnerSchema>

export const ActionRunnersResponseSchema = v.pipe(
  v.partial(
    v.object({
      runners: v.array(ActionRunnerSchema),
      total_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('ActionRunnersResponse returns Runners'),
)

export type ActionRunnersResponse = v.InferOutput<typeof ActionRunnersResponseSchema>

export const ActionTaskSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      display_title: v.pipe(
        v.string(),
        v.description('DisplayTitle is the display title for the workflow run'),
      ),
      event: v.pipe(
        v.string(),
        v.description('Event is the type of event that triggered the workflow'),
      ),
      head_branch: v.pipe(
        v.string(),
        v.description('HeadBranch is the branch that triggered the workflow'),
      ),
      head_sha: v.pipe(
        v.string(),
        v.description('HeadSHA is the commit SHA that triggered the workflow'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID is the unique identifier for the action task'),
      ),
      name: v.pipe(v.string(), v.description('Name is the name of the workflow')),
      run_number: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('RunNumber is the sequential number of the workflow run'),
      ),
      run_started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.pipe(
        v.string(),
        v.description('Status indicates the current status of the workflow run'),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL is the API URL for this workflow run'),
      ),
      workflow_id: v.pipe(
        v.string(),
        v.description('WorkflowID is the identifier of the workflow'),
      ),
    }),
  ),
  v.description('ActionTask represents a ActionTask'),
)

export type ActionTask = v.InferOutput<typeof ActionTaskSchema>

export const ActionTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      total_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('TotalCount is the total number of workflow runs'),
      ),
      workflow_runs: v.pipe(
        v.array(ActionTaskSchema),
        v.description('Entries contains the list of workflow runs'),
      ),
    }),
  ),
  v.description('ActionTaskResponse returns a ActionTask'),
)

export type ActionTaskResponse = v.InferOutput<typeof ActionTaskResponseSchema>

export const ActionVariableSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.string(), v.description('the value of the variable')),
      description: v.pipe(v.string(), v.description('the description of the variable')),
      name: v.pipe(v.string(), v.description('the name of the variable')),
      owner_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('the owner to which the variable belongs'),
      ),
      repo_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('the repository to which the variable belongs'),
      ),
    }),
  ),
  v.description('ActionVariable return value of the query API'),
)

export type ActionVariable = v.InferOutput<typeof ActionVariableSchema>

export const ActionWorkflowSchema = v.pipe(
  v.partial(
    v.object({
      badge_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('BadgeURL is the URL for the workflow badge'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      deleted_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('HTMLURL is the web URL for viewing the workflow'),
      ),
      id: v.pipe(v.string(), v.description('ID is the unique identifier for the workflow')),
      name: v.pipe(v.string(), v.description('Name is the name of the workflow')),
      path: v.pipe(v.string(), v.description('Path is the file path of the workflow')),
      state: v.pipe(
        v.string(),
        v.description('State indicates if the workflow is active or disabled'),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL is the API URL for this workflow'),
      ),
    }),
  ),
  v.description('ActionWorkflow represents a ActionWorkflow'),
)

export type ActionWorkflow = v.InferOutput<typeof ActionWorkflowSchema>

export const ActionWorkflowStepSchema = v.pipe(
  v.partial(
    v.object({
      completed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      conclusion: v.string(),
      name: v.string(),
      number: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.string(),
    }),
  ),
  v.description('ActionWorkflowStep represents a step of a WorkflowJob'),
)

export type ActionWorkflowStep = v.InferOutput<typeof ActionWorkflowStepSchema>

export const ActionWorkflowJobSchema = v.pipe(
  v.partial(
    v.object({
      completed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      conclusion: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      head_branch: v.string(),
      head_sha: v.string(),
      html_url: v.pipe(v.string(), v.url()),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      labels: v.array(v.string()),
      name: v.string(),
      run_attempt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      run_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      run_url: v.pipe(v.string(), v.url()),
      runner_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      runner_name: v.string(),
      started_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.string(),
      steps: v.array(ActionWorkflowStepSchema),
      url: v.pipe(v.string(), v.url()),
    }),
  ),
  v.description('ActionWorkflowJob represents a WorkflowJob'),
)

export type ActionWorkflowJob = v.InferOutput<typeof ActionWorkflowJobSchema>

export const ActionWorkflowJobsResponseSchema = v.pipe(
  v.partial(
    v.object({
      jobs: v.array(ActionWorkflowJobSchema),
      total_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('ActionWorkflowJobsResponse returns ActionWorkflowJobs'),
)

export type ActionWorkflowJobsResponse = v.InferOutput<typeof ActionWorkflowJobsResponseSchema>

export const ActionWorkflowResponseSchema = v.pipe(
  v.partial(
    v.object({
      total_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      workflows: v.array(ActionWorkflowSchema),
    }),
  ),
  v.description('ActionWorkflowResponse returns a ActionWorkflow'),
)

export type ActionWorkflowResponse = v.InferOutput<typeof ActionWorkflowResponseSchema>

export const ActionWorkflowRunsResponseSchema = v.pipe(
  v.partial(
    v.object({
      total_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      workflow_runs: v.array(ActionWorkflowRunSchema),
    }),
  ),
  v.description('ActionWorkflowRunsResponse returns ActionWorkflowRuns'),
)

export type ActionWorkflowRunsResponse = v.InferOutput<typeof ActionWorkflowRunsResponseSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
    v.object({
      browser_download_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('DownloadURL is the URL to download the attachment'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Created is the time when the attachment was uploaded'),
      ),
      digest: v.pipe(
        v.string(),
        v.description(
          'Digest is the SHA-256 of the content as "sha256:{hex}", omitted when not recorded at upload',
        ),
      ),
      download_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('DownloadCount is the number of times the attachment has been downloaded'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID is the unique identifier for the attachment'),
      ),
      name: v.pipe(v.string(), v.description('Name is the filename of the attachment')),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Size is the file size in bytes'),
      ),
      uuid: v.pipe(
        v.string(),
        v.description('UUID is the unique identifier for the attachment file'),
      ),
    }),
  ),
  v.description('Attachment a generic attachment'),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const CommentSchema = v.pipe(
  v.partial(
    v.object({
      assets: v.pipe(
        v.array(AttachmentSchema),
        v.description('Attachments contains files attached to the comment'),
      ),
      body: v.pipe(v.string(), v.description('Body contains the comment text content')),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('HTMLURL is the web URL for viewing the comment'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID is the unique identifier for the comment'),
      ),
      issue_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('IssueURL is the API URL for the issue'),
      ),
      pull_request_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('PRURL is the API URL for the pull request (if applicable)'),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user: UserSchema,
    }),
  ),
  v.description('Comment represents a comment on a commit or issue'),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const ActivitySchema = v.partial(
  v.object({
    act_user: UserSchema,
    act_user_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the user who performed the action'),
    ),
    comment: CommentSchema,
    comment_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the comment associated with the activity (if applicable)'),
    ),
    content: v.pipe(v.string(), v.description('Additional content or details about the activity')),
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the activity occurred'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unique identifier of the activity'),
    ),
    is_private: v.pipe(
      v.boolean(),
      v.description('Whether this activity is from a private repository'),
    ),
    op_type: v.pipe(
      v.picklist([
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
      ]),
      v.description('the type of action'),
    ),
    ref_name: v.pipe(
      v.string(),
      v.description('The name of the git reference (branch/tag) associated with the activity'),
    ),
    repo: RepositorySchema,
    repo_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the repository associated with the activity'),
    ),
    user_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the user who receives/sees this activity'),
    ),
  }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const RepoWritePermissionSchema = v.picklist(['read', 'write', 'admin'])

export type RepoWritePermission = v.InferOutput<typeof RepoWritePermissionSchema>

export const AddCollaboratorOptionSchema = v.pipe(
  v.partial(
    v.object({
      permission: v.pipe(
        RepoWritePermissionSchema,
        v.description('Permission level to grant the collaborator'),
      ),
    }),
  ),
  v.description(
    'AddCollaboratorOption options when adding a user as a collaborator of a repository',
  ),
)

export type AddCollaboratorOption = v.InferOutput<typeof AddCollaboratorOptionSchema>

export const AddTimeOptionSchema = v.pipe(
  v.object({
    created: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('time in seconds'),
    ),
    user_name: v.optional(
      v.pipe(
        v.string(),
        v.description('username of the user who spent the time working on the issue (optional)'),
      ),
    ),
  }),
  v.description('AddTimeOption options for adding time to an issue'),
)

export type AddTimeOption = v.InferOutput<typeof AddTimeOptionSchema>

export const AddToMergeQueueOptionSchema = v.pipe(
  v.partial(
    v.object({
      head_commit_id: v.pipe(
        v.string(),
        v.description('Only add the pull request if its head is still this commit'),
      ),
      jump: v.pipe(
        v.boolean(),
        v.description(
          'Put the pull request at the front of the queue, even if already queued, requires repository admin',
        ),
      ),
    }),
  ),
  v.description('AddToMergeQueueOption options for adding a pull request to the merge queue'),
)

export type AddToMergeQueueOption = v.InferOutput<typeof AddToMergeQueueOptionSchema>

export const AnnotatedTagObjectSchema = v.pipe(
  v.partial(
    v.object({
      sha: v.pipe(v.string(), v.description('The SHA hash of the tagged object')),
      type: v.pipe(v.string(), v.description('The type of the tagged object (e.g., commit, tree)')),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to access the tagged object'),
      ),
    }),
  ),
  v.description('AnnotatedTagObject contains meta information of the tag object'),
)

export type AnnotatedTagObject = v.InferOutput<typeof AnnotatedTagObjectSchema>

export const CommitUserSchema = v.partial(
  v.object({
    date: v.pipe(v.string(), v.description('Date is the commit date in string format')),
    email: v.pipe(
      v.pipe(v.string(), v.email()),
      v.description("Email is the person's email address"),
    ),
    name: v.pipe(v.string(), v.description("Name is the person's name")),
  }),
)

export type CommitUser = v.InferOutput<typeof CommitUserSchema>

export const PayloadUserSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.email()),
      name: v.pipe(v.string(), v.description('Full name of the commit author')),
      username: v.pipe(v.string(), v.description('username of the user')),
    }),
  ),
  v.description('PayloadUser represents the author or committer of a commit'),
)

export type PayloadUser = v.InferOutput<typeof PayloadUserSchema>

export const PayloadCommitVerificationSchema = v.pipe(
  v.partial(
    v.object({
      payload: v.pipe(v.string(), v.description('The signed payload content')),
      reason: v.pipe(v.string(), v.description('The reason for the verification status')),
      signature: v.pipe(v.string(), v.description('The GPG signature of the commit')),
      signer: PayloadUserSchema,
      verified: v.pipe(v.boolean(), v.description('Whether the commit signature is verified')),
    }),
  ),
  v.description('PayloadCommitVerification represents the GPG verification of a commit'),
)

export type PayloadCommitVerification = v.InferOutput<typeof PayloadCommitVerificationSchema>

export const AnnotatedTagSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('The message associated with the annotated tag')),
      object: AnnotatedTagObjectSchema,
      sha: v.pipe(v.string(), v.description('The SHA hash of the annotated tag')),
      tag: v.pipe(v.string(), v.description('The name of the annotated tag')),
      tagger: CommitUserSchema,
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to access the annotated tag'),
      ),
      verification: PayloadCommitVerificationSchema,
    }),
  ),
  v.description('AnnotatedTag represents an annotated tag'),
)

export type AnnotatedTag = v.InferOutput<typeof AnnotatedTagSchema>

export const IdentitySchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description("Email is the person's email address"),
      ),
      name: v.pipe(v.string(), v.description("Name is the person's name")),
    }),
  ),
  v.description("Identity for a person's identity like an author or committer"),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const CommitDateOptionsSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Author is the author date for the commit'),
      ),
      committer: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Committer is the committer date for the commit'),
      ),
    }),
  ),
  v.description('CommitDateOptions store dates for GIT_AUTHOR_DATE and GIT_COMMITTER_DATE'),
)

export type CommitDateOptions = v.InferOutput<typeof CommitDateOptionsSchema>

export const ApplyDiffPatchFileOptionsSchema = v.pipe(
  v.object({
    author: v.optional(IdentitySchema),
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
      ),
    ),
    committer: v.optional(IdentitySchema),
    content: v.string(),
    dates: v.optional(CommitDateOptionsSchema),
    force_push: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
      ),
    ),
    new_branch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
      ),
    ),
    signoff: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
        ),
      ),
    ),
  }),
  v.description(
    'ApplyDiffPatchFileOptions options for applying a diff patch\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  ),
)

export type ApplyDiffPatchFileOptions = v.InferOutput<typeof ApplyDiffPatchFileOptionsSchema>

export const BadgeSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      image_url: v.pipe(v.string(), v.url()),
      slug: v.string(),
    }),
  ),
  v.description('Badge represents a user badge'),
)

export type Badge = v.InferOutput<typeof BadgeSchema>

export const PayloadCommitSchema = v.pipe(
  v.partial(
    v.object({
      added: v.pipe(v.array(v.string()), v.description('List of files added in this commit')),
      author: PayloadUserSchema,
      committer: PayloadUserSchema,
      id: v.pipe(v.string(), v.description('sha1 hash of the commit')),
      message: v.pipe(v.string(), v.description('The commit message')),
      modified: v.pipe(v.array(v.string()), v.description('List of files modified in this commit')),
      removed: v.pipe(v.array(v.string()), v.description('List of files removed in this commit')),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the commit was made'),
      ),
      tree_id: v.string(),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to view this commit')),
      verification: PayloadCommitVerificationSchema,
    }),
  ),
  v.description('PayloadCommit represents a commit'),
)

export type PayloadCommit = v.InferOutput<typeof PayloadCommitSchema>

export const BranchSchema = v.pipe(
  v.partial(
    v.object({
      commit: PayloadCommitSchema,
      effective_branch_protection_name: v.pipe(
        v.string(),
        v.description(
          'EffectiveBranchProtectionName is the name of the effective branch protection rule',
        ),
      ),
      enable_status_check: v.pipe(
        v.boolean(),
        v.description('EnableStatusCheck indicates if status checks are enabled'),
      ),
      name: v.pipe(v.string(), v.description('Name is the branch name')),
      protected: v.pipe(
        v.boolean(),
        v.description('Protected indicates if the branch is protected'),
      ),
      required_approvals: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('RequiredApprovals is the number of required approvals for pull requests'),
      ),
      status_check_contexts: v.pipe(
        v.array(v.string()),
        v.description('StatusCheckContexts contains the list of required status check contexts'),
      ),
      user_can_merge: v.pipe(
        v.boolean(),
        v.description('UserCanMerge indicates if the current user can merge to this branch'),
      ),
      user_can_push: v.pipe(
        v.boolean(),
        v.description('UserCanPush indicates if the current user can push to this branch'),
      ),
    }),
  ),
  v.description('Branch represents a repository branch'),
)

export type Branch = v.InferOutput<typeof BranchSchema>

export const MergeQueueGroupingStrategySchema = v.picklist(['ALLGREEN', 'HEADGREEN'])

export type MergeQueueGroupingStrategy = v.InferOutput<typeof MergeQueueGroupingStrategySchema>

export const MergeQueueMergeMethodSchema = v.picklist(['merge', 'rebase', 'rebase-merge', 'squash'])

export type MergeQueueMergeMethod = v.InferOutput<typeof MergeQueueMergeMethodSchema>

export const BranchProtectionMergeQueueSchema = v.pipe(
  v.partial(
    v.object({
      check_response_timeout_minutes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Minutes after which required checks that did not report count as failed'),
      ),
      grouping_strategy: v.pipe(
        MergeQueueGroupingStrategySchema,
        v.description(
          'ALLGREEN requires every entry to pass, HEADGREEN only the last entry of a group',
        ),
      ),
      max_entries_to_build: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
        ),
      ),
      max_entries_to_merge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Maximum number of pull requests merged together'),
      ),
      merge_method: v.pipe(
        MergeQueueMergeMethodSchema,
        v.description('merge, rebase, rebase-merge or squash'),
      ),
      min_entries_to_merge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Minimum number of pull requests merged together'),
      ),
      min_entries_to_merge_wait_minutes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Minutes to wait for the minimum group size before merging anyway'),
      ),
    }),
  ),
  v.description('BranchProtectionMergeQueue holds the merge queue settings of a branch protection'),
)

export type BranchProtectionMergeQueue = v.InferOutput<typeof BranchProtectionMergeQueueSchema>

export const BranchProtectionSchema = v.pipe(
  v.partial(
    v.object({
      approvals_whitelist_teams: v.array(v.string()),
      approvals_whitelist_username: v.array(v.string()),
      block_admin_merge_override: v.boolean(),
      block_on_codeowner_reviews: v.boolean(),
      block_on_official_review_requests: v.boolean(),
      block_on_outdated_branch: v.boolean(),
      block_on_rejected_reviews: v.boolean(),
      branch_name: v.string(),
      bypass_allowlist_teams: v.array(v.string()),
      bypass_allowlist_usernames: v.array(v.string()),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      deletion_allowlist_teams: v.array(v.string()),
      deletion_allowlist_usernames: v.array(v.string()),
      dismiss_stale_approvals: v.boolean(),
      enable_approvals_whitelist: v.boolean(),
      enable_bypass_allowlist: v.boolean(),
      enable_deletion: v.boolean(),
      enable_deletion_allowlist: v.boolean(),
      enable_force_push: v.boolean(),
      enable_force_push_allowlist: v.boolean(),
      enable_merge_whitelist: v.boolean(),
      enable_push: v.boolean(),
      enable_push_whitelist: v.boolean(),
      enable_status_check: v.boolean(),
      force_push_allowlist_deploy_keys: v.boolean(),
      force_push_allowlist_teams: v.array(v.string()),
      force_push_allowlist_usernames: v.array(v.string()),
      ignore_stale_approvals: v.boolean(),
      merge_queue: BranchProtectionMergeQueueSchema,
      merge_whitelist_teams: v.array(v.string()),
      merge_whitelist_usernames: v.array(v.string()),
      priority: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Priority is the priority of this branch protection rule'),
      ),
      protected_file_patterns: v.string(),
      push_whitelist_deploy_keys: v.boolean(),
      push_whitelist_teams: v.array(v.string()),
      push_whitelist_usernames: v.array(v.string()),
      require_merge_queue: v.boolean(),
      require_signed_commits: v.boolean(),
      required_approvals: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      rule_name: v.pipe(
        v.string(),
        v.description('RuleName is the name of the branch protection rule'),
      ),
      status_check_contexts: v.array(v.string()),
      unprotected_file_patterns: v.string(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('BranchProtection represents a branch protection for a repository'),
)

export type BranchProtection = v.InferOutput<typeof BranchProtectionSchema>

export const BranchProtectionMergeQueueOptionSchema = v.pipe(
  v.partial(
    v.object({
      check_response_timeout_minutes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Minutes after which required checks that did not report count as failed'),
      ),
      grouping_strategy: v.pipe(
        MergeQueueGroupingStrategySchema,
        v.description(
          'ALLGREEN requires every entry to pass, HEADGREEN only the last entry of a group',
        ),
      ),
      max_entries_to_build: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Maximum number of queue entries built and tested at the same time, 0 pauses new builds',
        ),
      ),
      max_entries_to_merge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Maximum number of pull requests merged together'),
      ),
      merge_method: v.pipe(
        MergeQueueMergeMethodSchema,
        v.description('merge, rebase, rebase-merge or squash'),
      ),
      min_entries_to_merge: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Minimum number of pull requests merged together'),
      ),
      min_entries_to_merge_wait_minutes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Minutes to wait for the minimum group size before merging anyway'),
      ),
    }),
  ),
  v.description(
    'BranchProtectionMergeQueueOption sets merge queue settings of a branch protection, unset fields are kept',
  ),
)

export type BranchProtectionMergeQueueOption = v.InferOutput<
  typeof BranchProtectionMergeQueueOptionSchema
>

export const ChangeFileOperationSchema = v.pipe(
  v.object({
    content: v.optional(
      v.pipe(v.string(), v.description('new or updated file content, it must be base64 encoded')),
    ),
    from_path: v.optional(v.pipe(v.string(), v.description('old path of the file to move'))),
    operation: v.pipe(
      v.picklist(['create', 'update', 'upload', 'rename', 'delete']),
      v.description(
        'indicates what to do with the file: "create" for creating a new file, "update" for updating an existing file,\n"upload" for creating or updating a file, "rename" for renaming a file, and "delete" for deleting an existing file.',
      ),
    ),
    path: v.pipe(v.string(), v.description('path to the existing or new file')),
    sha: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'the blob ID (SHA) for the file that already exists, required for changing existing files',
        ),
      ),
    ),
  }),
  v.description('ChangeFileOperation for creating, updating or deleting a file'),
)

export type ChangeFileOperation = v.InferOutput<typeof ChangeFileOperationSchema>

export const ChangeFilesOptionsSchema = v.pipe(
  v.object({
    author: v.optional(IdentitySchema),
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
      ),
    ),
    committer: v.optional(IdentitySchema),
    dates: v.optional(CommitDateOptionsSchema),
    files: v.pipe(v.array(ChangeFileOperationSchema), v.description('list of file operations')),
    force_push: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
      ),
    ),
    new_branch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
      ),
    ),
    signoff: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
        ),
      ),
    ),
  }),
  v.description(
    'ChangeFilesOptions options for creating, updating or deleting multiple files\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  ),
)

export type ChangeFilesOptions = v.InferOutput<typeof ChangeFilesOptionsSchema>

export const ChangedFileSchema = v.pipe(
  v.partial(
    v.object({
      additions: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of lines added to the file'),
      ),
      changes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of changes to the file'),
      ),
      contents_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The API URL to get the file contents'),
      ),
      deletions: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of lines deleted from the file'),
      ),
      filename: v.pipe(v.string(), v.description('The name of the changed file')),
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The HTML URL to view the file changes'),
      ),
      previous_filename: v.pipe(
        v.string(),
        v.description('The previous filename if the file was renamed'),
      ),
      raw_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The raw URL to download the file'),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the file change (added, modified, deleted, etc.)'),
      ),
    }),
  ),
  v.description('ChangedFile store information about files affected by the pull request'),
)

export type ChangedFile = v.InferOutput<typeof ChangedFileSchema>

export const CodeSearchTextMatchTermSchema = v.partial(
  v.object({
    indices: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Start and end UTF-8 byte offsets in the fragment, end-exclusive'),
    ),
    text: v.string(),
  }),
)

export type CodeSearchTextMatchTerm = v.InferOutput<typeof CodeSearchTextMatchTermSchema>

export const CodeSearchTextMatchSchema = v.partial(
  v.object({
    fragment: v.string(),
    matches: v.array(CodeSearchTextMatchTermSchema),
    object_type: v.string(),
    object_url: v.pipe(v.string(), v.url()),
    property: v.string(),
  }),
)

export type CodeSearchTextMatch = v.InferOutput<typeof CodeSearchTextMatchSchema>

export const CodeSearchResultItemSchema = v.partial(
  v.object({
    html_url: v.pipe(v.pipe(v.string(), v.url()), v.description('File URL at the searched commit')),
    language: v.pipe(v.string(), v.description('Programming language (Gitea extension)')),
    name: v.string(),
    path: v.string(),
    repository: RepositorySchema,
    text_matches: v.array(CodeSearchTextMatchSchema),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Contents API URL at the searched commit'),
    ),
  }),
)

export type CodeSearchResultItem = v.InferOutput<typeof CodeSearchResultItemSchema>

export const CodeSearchResultsSchema = v.partial(
  v.object({
    incomplete_results: v.pipe(v.boolean(), v.description('Search stopped early')),
    items: v.array(CodeSearchResultItemSchema),
    total_count: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type CodeSearchResults = v.InferOutput<typeof CodeSearchResultsSchema>

export const CommitStatusStateSchema = v.picklist([
  'pending',
  'running',
  'success',
  'error',
  'failure',
  'warning',
  'skipped',
])

export type CommitStatusState = v.InferOutput<typeof CommitStatusStateSchema>

export const CommitStatusSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        v.string(),
        v.description('Context is the unique context identifier for the status'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      creator: UserSchema,
      description: v.pipe(
        v.string(),
        v.description('Description provides a brief description of the status'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID is the unique identifier for the commit status'),
      ),
      status: v.pipe(
        CommitStatusStateSchema,
        v.description(
          'State represents the status state (pending, running, success, error, failure, warning, skipped)',
        ),
      ),
      target_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('TargetURL is the URL to link to for more details'),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('URL is the API URL for this status')),
    }),
  ),
  v.description('CommitStatus holds a single status of a single Commit'),
)

export type CommitStatus = v.InferOutput<typeof CommitStatusSchema>

export const CombinedStatusSchema = v.pipe(
  v.partial(
    v.object({
      commit_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('CommitURL is the API URL for the commit'),
      ),
      repository: RepositorySchema,
      sha: v.pipe(v.string(), v.description('SHA is the commit SHA this status applies to')),
      state: v.pipe(
        CommitStatusStateSchema,
        v.description('State is the overall combined status state'),
      ),
      statuses: v.pipe(
        v.array(CommitStatusSchema),
        v.description('Statuses contains all individual commit statuses'),
      ),
      total_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('TotalCount is the total number of statuses'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL is the API URL for this combined status'),
      ),
    }),
  ),
  v.description('CombinedStatus holds the combined state of several statuses for a single commit'),
)

export type CombinedStatus = v.InferOutput<typeof CombinedStatusSchema>

export const CommitMetaSchema = v.partial(
  v.object({
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Created is the time when the commit was created'),
    ),
    sha: v.pipe(v.string(), v.description('SHA is the commit SHA hash')),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('URL is the API URL for the commit')),
  }),
)

export type CommitMeta = v.InferOutput<typeof CommitMetaSchema>

export const RepoCommitSchema = v.partial(
  v.object({
    author: CommitUserSchema,
    committer: CommitUserSchema,
    message: v.pipe(v.string(), v.description('Message is the commit message')),
    tree: CommitMetaSchema,
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('URL is the API URL for the commit')),
    verification: PayloadCommitVerificationSchema,
  }),
)

export type RepoCommit = v.InferOutput<typeof RepoCommitSchema>

export const CommitAffectedFilesSchema = v.pipe(
  v.partial(
    v.object({
      filename: v.pipe(v.string(), v.description('Filename is the path of the affected file')),
      status: v.pipe(
        v.string(),
        v.description('Status indicates how the file was affected (added, modified, deleted)'),
      ),
    }),
  ),
  v.description('CommitAffectedFiles store information about files affected by the commit'),
)

export type CommitAffectedFiles = v.InferOutput<typeof CommitAffectedFilesSchema>

export const CommitStatsSchema = v.pipe(
  v.partial(
    v.object({
      additions: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Additions is the number of lines added'),
      ),
      deletions: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Deletions is the number of lines deleted'),
      ),
      total: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Total is the total number of lines changed'),
      ),
    }),
  ),
  v.description('CommitStats is statistics for a RepoCommit'),
)

export type CommitStats = v.InferOutput<typeof CommitStatsSchema>

export const CommitSchema = v.partial(
  v.object({
    author: UserSchema,
    commit: RepoCommitSchema,
    committer: UserSchema,
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Created is the time when the commit was created'),
    ),
    files: v.pipe(
      v.array(CommitAffectedFilesSchema),
      v.description('Files contains information about files affected by the commit'),
    ),
    html_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('HTMLURL is the web URL for viewing the commit'),
    ),
    parents: v.pipe(
      v.array(CommitMetaSchema),
      v.description('Parents contains the parent commit information'),
    ),
    sha: v.pipe(v.string(), v.description('SHA is the commit SHA hash')),
    stats: CommitStatsSchema,
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('URL is the API URL for the commit')),
  }),
)

export type Commit = v.InferOutput<typeof CommitSchema>

export const CompareSchema = v.partial(
  v.object({
    commits: v.array(CommitSchema),
    total_commits: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type Compare = v.InferOutput<typeof CompareSchema>

export const FileLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      git: v.pipe(v.string(), v.description('GitURL is the Git API URL for this file')),
      html: v.pipe(v.string(), v.description('HTMLURL is the web URL for this file')),
      self: v.pipe(v.string(), v.description('Self is the API URL for this file')),
    }),
  ),
  v.description("FileLinksResponse contains the links for a repo's file"),
)

export type FileLinksResponse = v.InferOutput<typeof FileLinksResponseSchema>

export const ContentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      _links: FileLinksResponseSchema,
      content: v.pipe(
        v.string(),
        v.description('`content` is populated when `type` is `file`, otherwise null'),
      ),
      download_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('DownloadURL is the direct download URL for this file'),
      ),
      encoding: v.pipe(
        v.string(),
        v.description('`encoding` is populated when `type` is `file`, otherwise null'),
      ),
      git_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('GitURL is the Git API URL for this blob or tree'),
      ),
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('HTMLURL is the web URL for this file or directory'),
      ),
      last_author_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      last_commit_message: v.pipe(
        v.string(),
        v.description(
          'LastCommitMessage is the message of the last commit that affected this file',
        ),
      ),
      last_commit_sha: v.pipe(
        v.string(),
        v.description('LastCommitSHA is the SHA of the last commit that affected this file'),
      ),
      last_committer_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      lfs_oid: v.pipe(
        v.string(),
        v.description('LfsOid is the Git LFS object ID if this file is stored in LFS'),
      ),
      lfs_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('LfsSize is the file size if this file is stored in LFS'),
      ),
      mode: v.pipe(
        v.string(),
        v.description(
          '`mode` is the Git file mode as an octal string, e.g. `100644` (regular), `100755` (executable), `120000` (symlink), `160000` (submodule)',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name is the file or directory name')),
      path: v.pipe(v.string(), v.description('Path is the full path to the file or directory')),
      sha: v.pipe(v.string(), v.description('SHA is the Git blob or tree SHA')),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Size is the file size in bytes'),
      ),
      submodule_git_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          '`submodule_git_url` is populated when `type` is `submodule`, otherwise null',
        ),
      ),
      target: v.pipe(
        v.string(),
        v.description('`target` is populated when `type` is `symlink`, otherwise null'),
      ),
      type: v.pipe(
        v.string(),
        v.description('`type` will be `file`, `dir`, `symlink`, or `submodule`'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL is the API URL for this file or directory'),
      ),
    }),
  ),
  v.description(
    "ContentsResponse contains information about a repo's entry's (dir, file, symlink, submodule) metadata and content",
  ),
)

export type ContentsResponse = v.InferOutput<typeof ContentsResponseSchema>

export const ContentsExtResponseSchema = v.partial(
  v.object({
    dir_contents: v.pipe(
      v.array(ContentsResponseSchema),
      v.description('DirContents contains directory listing when the path represents a directory'),
    ),
    file_contents: ContentsResponseSchema,
  }),
)

export type ContentsExtResponse = v.InferOutput<typeof ContentsExtResponseSchema>

export const CreateAccessTokenOptionSchema = v.pipe(
  v.object({
    name: v.string(),
    scopes: v.optional(
      v.pipe(
        v.array(v.string()),
        v.metadata({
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
    ),
  }),
  v.description('CreateAccessTokenOption options when create access token'),
)

export type CreateAccessTokenOption = v.InferOutput<typeof CreateAccessTokenOptionSchema>

export const CreateActionWorkflowDispatchSchema = v.pipe(
  v.object({
    inputs: v.optional(v.record(v.string(), v.string())),
    ref: v.pipe(v.string(), v.metadata({ examples: ['refs/heads/main'] })),
  }),
  v.description(
    'CreateActionWorkflowDispatch represents the payload for triggering a workflow dispatch event',
  ),
)

export type CreateActionWorkflowDispatch = v.InferOutput<typeof CreateActionWorkflowDispatchSchema>

export const CreateBranchProtectionOptionSchema = v.pipe(
  v.partial(
    v.object({
      approvals_whitelist_teams: v.array(v.string()),
      approvals_whitelist_username: v.array(v.string()),
      block_admin_merge_override: v.boolean(),
      block_on_codeowner_reviews: v.boolean(),
      block_on_official_review_requests: v.boolean(),
      block_on_outdated_branch: v.boolean(),
      block_on_rejected_reviews: v.boolean(),
      branch_name: v.string(),
      bypass_allowlist_teams: v.array(v.string()),
      bypass_allowlist_usernames: v.array(v.string()),
      deletion_allowlist_teams: v.array(v.string()),
      deletion_allowlist_usernames: v.array(v.string()),
      dismiss_stale_approvals: v.boolean(),
      enable_approvals_whitelist: v.boolean(),
      enable_bypass_allowlist: v.boolean(),
      enable_deletion: v.boolean(),
      enable_deletion_allowlist: v.boolean(),
      enable_force_push: v.boolean(),
      enable_force_push_allowlist: v.pipe(
        v.boolean(),
        v.description('EnableForcePushAllowlist only takes effect when enable_force_push is true'),
      ),
      enable_merge_whitelist: v.boolean(),
      enable_push: v.boolean(),
      enable_push_whitelist: v.boolean(),
      enable_status_check: v.boolean(),
      force_push_allowlist_deploy_keys: v.boolean(),
      force_push_allowlist_teams: v.array(v.string()),
      force_push_allowlist_usernames: v.array(v.string()),
      ignore_stale_approvals: v.boolean(),
      merge_queue: BranchProtectionMergeQueueOptionSchema,
      merge_whitelist_teams: v.array(v.string()),
      merge_whitelist_usernames: v.array(v.string()),
      priority: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      protected_file_patterns: v.string(),
      push_whitelist_deploy_keys: v.boolean(),
      push_whitelist_teams: v.array(v.string()),
      push_whitelist_usernames: v.array(v.string()),
      require_merge_queue: v.boolean(),
      require_signed_commits: v.boolean(),
      required_approvals: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      rule_name: v.string(),
      status_check_contexts: v.array(v.string()),
      unprotected_file_patterns: v.string(),
    }),
  ),
  v.description('CreateBranchProtectionOption options for creating a branch protection'),
)

export type CreateBranchProtectionOption = v.InferOutput<typeof CreateBranchProtectionOptionSchema>

export const CreateBranchRepoOptionSchema = v.pipe(
  v.object({
    new_branch_name: v.pipe(v.string(), v.description('Name of the branch to create')),
    old_branch_name: v.optional(
      v.pipe(v.string(), v.description('Name of the old branch to create from')),
    ),
    old_ref_name: v.optional(
      v.pipe(v.string(), v.description('Name of the old branch/tag/commit to create from')),
    ),
  }),
  v.description('CreateBranchRepoOption options when creating a branch in a repository'),
)

export type CreateBranchRepoOption = v.InferOutput<typeof CreateBranchRepoOptionSchema>

export const CreateDeployKeyTokenOptionSchema = v.object({
  read_only: v.optional(
    v.pipe(v.boolean(), v.description('Describe if the token has only read access or read/write')),
  ),
  title: v.pipe(v.string(), v.description('Title of the token to add')),
})

export type CreateDeployKeyTokenOption = v.InferOutput<typeof CreateDeployKeyTokenOptionSchema>

export const CreateEmailOptionSchema = v.pipe(
  v.partial(
    v.object({ emails: v.pipe(v.array(v.string()), v.description('email addresses to add')) }),
  ),
  v.description('CreateEmailOption options when creating email addresses'),
)

export type CreateEmailOption = v.InferOutput<typeof CreateEmailOptionSchema>

export const CreateFileOptionsSchema = v.pipe(
  v.object({
    author: v.optional(IdentitySchema),
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
      ),
    ),
    committer: v.optional(IdentitySchema),
    content: v.pipe(v.string(), v.description('content must be base64 encoded')),
    dates: v.optional(CommitDateOptionsSchema),
    force_push: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
      ),
    ),
    new_branch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
      ),
    ),
    signoff: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
        ),
      ),
    ),
  }),
  v.description(
    'CreateFileOptions options for creating a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  ),
)

export type CreateFileOptions = v.InferOutput<typeof CreateFileOptionsSchema>

export const CreateForkOptionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('name of the forked repository')),
      organization: v.pipe(
        v.string(),
        v.description('organization name, if forking into an organization'),
      ),
    }),
  ),
  v.description('CreateForkOption options for creating a fork'),
)

export type CreateForkOption = v.InferOutput<typeof CreateForkOptionSchema>

export const CreateGPGKeyOptionSchema = v.pipe(
  v.object({
    armored_public_key: v.pipe(v.string(), v.description('An armored GPG key to add')),
    armored_signature: v.optional(
      v.pipe(v.string(), v.description('An optional armored signature for the GPG key')),
    ),
  }),
  v.description('CreateGPGKeyOption options create user GPG key'),
)

export type CreateGPGKeyOption = v.InferOutput<typeof CreateGPGKeyOptionSchema>

export const CreateHookOptionConfigSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description(
    'CreateHookOptionConfig has all config options in it\nrequired are "content_type" and "url" Required',
  ),
)

export type CreateHookOptionConfig = v.InferOutput<typeof CreateHookOptionConfigSchema>

export const CreateHookOptionSchema = v.pipe(
  v.object({
    active: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the webhook should be active upon creation'),
    ),
    authorization_header: v.optional(
      v.pipe(v.string(), v.description('Authorization header to include in webhook requests')),
    ),
    branch_filter: v.optional(
      v.pipe(
        v.string(),
        v.description('Branch filter pattern to determine which branches trigger the webhook'),
      ),
    ),
    config: CreateHookOptionConfigSchema,
    events: v.optional(
      v.pipe(v.array(v.string()), v.description('List of events that will trigger this webhook')),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('Optional human-readable name for the webhook')),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of the webhook to create'),
    ),
  }),
  v.description('CreateHookOption options when create a hook'),
)

export type CreateHookOption = v.InferOutput<typeof CreateHookOptionSchema>

export const CreateIssueCommentOptionSchema = v.pipe(
  v.object({ body: v.pipe(v.string(), v.description('Body is the comment text content')) }),
  v.description('CreateIssueCommentOption options for creating a comment on an issue'),
)

export type CreateIssueCommentOption = v.InferOutput<typeof CreateIssueCommentOptionSchema>

export const CreateIssueOptionSchema = v.pipe(
  v.object({
    assignee: v.optional(
      v.pipe(v.string(), v.description('deprecated'), v.metadata({ deprecated: true })),
    ),
    assignees: v.optional(v.array(v.string())),
    body: v.optional(v.string()),
    closed: v.optional(v.boolean()),
    due_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('list of label ids'),
      ),
    ),
    milestone: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('milestone id'),
      ),
    ),
    projects: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('list of project ids'),
      ),
    ),
    ref: v.optional(v.string()),
    title: v.string(),
  }),
  v.description('CreateIssueOption options to create one issue'),
)

export type CreateIssueOption = v.InferOutput<typeof CreateIssueOptionSchema>

export const CreateKeyOptionSchema = v.object({
  key: v.pipe(v.string(), v.description('An armored SSH key to add')),
  read_only: v.optional(
    v.pipe(v.boolean(), v.description('Describe if the key has only read access or read/write')),
  ),
  title: v.pipe(v.string(), v.description('Title of the key to add')),
})

export type CreateKeyOption = v.InferOutput<typeof CreateKeyOptionSchema>

export const CreateLabelOptionSchema = v.pipe(
  v.object({
    color: v.pipe(v.string(), v.metadata({ examples: ['#00aabb'] })),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description("Description provides additional context about the label's purpose"),
      ),
    ),
    exclusive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
    is_archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
    name: v.pipe(v.string(), v.description('Name is the display name for the new label')),
  }),
  v.description('CreateLabelOption options for creating a label'),
)

export type CreateLabelOption = v.InferOutput<typeof CreateLabelOptionSchema>

export const StateTypeSchema = v.picklist(['open', 'closed'])

export type StateType = v.InferOutput<typeof StateTypeSchema>

export const CreateMilestoneOptionSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Description provides details about the milestone'),
      ),
      due_on: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Deadline is the due date for the milestone'),
      ),
      state: v.pipe(
        StateTypeSchema,
        v.description('State indicates the initial state of the milestone'),
      ),
      title: v.pipe(v.string(), v.description('Title is the title of the new milestone')),
    }),
  ),
  v.description('CreateMilestoneOption options for creating a milestone'),
)

export type CreateMilestoneOption = v.InferOutput<typeof CreateMilestoneOptionSchema>

export const CreateOAuth2ApplicationOptionsSchema = v.pipe(
  v.partial(
    v.object({
      confidential_client: v.pipe(v.boolean(), v.description('Whether the client is confidential')),
      name: v.pipe(v.string(), v.description('The name of the OAuth2 application')),
      redirect_uris: v.pipe(
        v.array(v.string()),
        v.description('The list of allowed redirect URIs'),
      ),
      skip_secondary_authorization: v.pipe(
        v.boolean(),
        v.description('Whether to skip secondary authorization'),
      ),
    }),
  ),
  v.description('CreateOAuth2ApplicationOptions holds options to create an oauth2 application'),
)

export type CreateOAuth2ApplicationOptions = v.InferOutput<
  typeof CreateOAuth2ApplicationOptionsSchema
>

export const CreateOrUpdateSecretOptionSchema = v.pipe(
  v.object({
    data: v.pipe(v.string(), v.description('Data of the secret to update')),
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the secret to update')),
    ),
  }),
  v.description('CreateOrUpdateSecretOption options when creating or updating secret'),
)

export type CreateOrUpdateSecretOption = v.InferOutput<typeof CreateOrUpdateSecretOptionSchema>

export const CreateOrgOptionSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(v.string(), v.description('The description of the organization')),
    ),
    email: v.optional(v.pipe(v.string(), v.description('The email address of the organization'))),
    full_name: v.optional(
      v.pipe(v.string(), v.description('The full display name of the organization')),
    ),
    location: v.optional(v.pipe(v.string(), v.description('The location of the organization'))),
    repo_admin_change_team_access: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether repository administrators can change team access'),
      ),
    ),
    username: v.pipe(v.string(), v.description('username of the organization')),
    visibility: v.optional(
      v.pipe(
        VisibilityStringSchema,
        v.description('possible values are `public` (default), `limited` or `private`'),
      ),
    ),
    website: v.optional(v.pipe(v.string(), v.description('The website URL of the organization'))),
  }),
  v.description('CreateOrgOption options for creating an organization'),
)

export type CreateOrgOption = v.InferOutput<typeof CreateOrgOptionSchema>

export const CreateProjectColumnOptionSchema = v.pipe(
  v.object({
    color: v.optional(
      v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
    ),
    title: v.string(),
  }),
  v.description('CreateProjectColumnOption represents options for creating a project column'),
)

export type CreateProjectColumnOption = v.InferOutput<typeof CreateProjectColumnOptionSchema>

export const CreateProjectOptionSchema = v.pipe(
  v.object({
    card_type: v.optional(
      v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
    ),
    description: v.optional(v.string()),
    template_type: v.optional(
      v.pipe(v.string(), v.description('Template type: "none", "basic_kanban" or "bug_triage"')),
    ),
    title: v.string(),
  }),
  v.description('CreateProjectOption represents options for creating a project'),
)

export type CreateProjectOption = v.InferOutput<typeof CreateProjectOptionSchema>

export const ProjectWorkflowActionsSchema = v.pipe(
  v.partial(
    v.object({
      add_label_ids: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      column_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      issue_state: v.pipe(v.string(), v.description('"close" or "reopen"')),
      remove_label_ids: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.description('ProjectWorkflowActions describes what a project workflow does to a matching item'),
)

export type ProjectWorkflowActions = v.InferOutput<typeof ProjectWorkflowActionsSchema>

export const ProjectWorkflowFiltersSchema = v.pipe(
  v.partial(
    v.object({
      issue_type: v.pipe(
        v.string(),
        v.description('"issue" or "pull_request", empty matches both'),
      ),
      label_ids: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('the item must have all of these labels'),
      ),
      source_column_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('only for item_column_changed'),
      ),
      target_column_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('only for item_column_changed'),
      ),
    }),
  ),
  v.description('ProjectWorkflowFilters restricts which items a project workflow runs for'),
)

export type ProjectWorkflowFilters = v.InferOutput<typeof ProjectWorkflowFiltersSchema>

export const CreateProjectWorkflowOptionSchema = v.pipe(
  v.object({
    actions: v.optional(ProjectWorkflowActionsSchema),
    enabled: v.optional(v.pipe(v.boolean(), v.description('defaults to true'))),
    event: v.string(),
    filters: v.optional(ProjectWorkflowFiltersSchema),
  }),
  v.description('CreateProjectWorkflowOption options for creating a project workflow'),
)

export type CreateProjectWorkflowOption = v.InferOutput<typeof CreateProjectWorkflowOptionSchema>

export const CreatePullRequestOptionSchema = v.pipe(
  v.partial(
    v.object({
      allow_maintainer_edit: v.pipe(
        v.boolean(),
        v.description('Whether maintainers can edit the pull request'),
      ),
      assignee: v.pipe(v.string(), v.description('The primary assignee username')),
      assignees: v.pipe(v.array(v.string()), v.description('The list of assignee usernames')),
      base: v.pipe(v.string(), v.description('The base branch for the pull request')),
      body: v.pipe(v.string(), v.description('The description body of the pull request')),
      due_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      head: v.pipe(
        v.string(),
        v.description(
          "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
        ),
      ),
      labels: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The list of label IDs to assign to the pull request'),
      ),
      milestone: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The milestone ID to assign to the pull request'),
      ),
      reviewers: v.pipe(v.array(v.string()), v.description('The list of reviewer usernames')),
      team_reviewers: v.pipe(v.array(v.string()), v.description('The list of team reviewer names')),
      title: v.pipe(v.string(), v.description('The title of the pull request')),
    }),
  ),
  v.description('CreatePullRequestOption options when creating a pull request'),
)

export type CreatePullRequestOption = v.InferOutput<typeof CreatePullRequestOptionSchema>

export const CreatePullReviewCommentSchema = v.pipe(
  v.object({
    body: v.optional(v.string()),
    new_position: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('if comment to new file line or 0'),
      ),
    ),
    old_position: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('if comment to old file line or 0'),
      ),
    ),
    path: v.pipe(v.string(), v.description('the tree path')),
  }),
  v.description('CreatePullReviewComment represent a review comment for creation api'),
)

export type CreatePullReviewComment = v.InferOutput<typeof CreatePullReviewCommentSchema>

export const CreatePullReviewCommentReplyOptionsSchema = v.pipe(
  v.partial(v.object({ body: v.string() })),
  v.description(
    'CreatePullReviewCommentReplyOptions are options to reply to a pull request review comment',
  ),
)

export type CreatePullReviewCommentReplyOptions = v.InferOutput<
  typeof CreatePullReviewCommentReplyOptionsSchema
>

export const ReviewStateTypeSchema = v.picklist([
  'APPROVED',
  'PENDING',
  'COMMENT',
  'REQUEST_CHANGES',
  'REQUEST_REVIEW',
])

export type ReviewStateType = v.InferOutput<typeof ReviewStateTypeSchema>

export const CreatePullReviewOptionsSchema = v.pipe(
  v.partial(
    v.object({
      body: v.string(),
      comments: v.array(CreatePullReviewCommentSchema),
      commit_id: v.string(),
      event: ReviewStateTypeSchema,
    }),
  ),
  v.description('CreatePullReviewOptions are options to create a pull request review'),
)

export type CreatePullReviewOptions = v.InferOutput<typeof CreatePullReviewOptionsSchema>

export const CreatePushMirrorOptionSchema = v.partial(
  v.object({
    interval: v.pipe(v.string(), v.description('The sync interval for automatic updates')),
    remote_address: v.pipe(v.string(), v.description('The remote repository URL to push to')),
    remote_password: v.pipe(
      v.string(),
      v.description('The password for authentication with the remote repository'),
    ),
    remote_username: v.pipe(
      v.string(),
      v.description('The username for authentication with the remote repository'),
    ),
    sync_on_commit: v.pipe(v.boolean(), v.description('Whether to sync on every commit')),
  }),
)

export type CreatePushMirrorOption = v.InferOutput<typeof CreatePushMirrorOptionSchema>

export const MakeLatestSchema = v.picklist(['true', 'false', 'legacy'])

export type MakeLatest = v.InferOutput<typeof MakeLatestSchema>

export const CreateReleaseOptionSchema = v.pipe(
  v.object({
    body: v.optional(v.pipe(v.string(), v.description('The release notes or description'))),
    draft: v.optional(
      v.pipe(v.boolean(), v.description('Whether to create the release as a draft')),
    ),
    make_latest: v.optional(
      v.pipe(
        MakeLatestSchema,
        v.description(
          '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
        ),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The display title of the release'))),
    prerelease: v.optional(
      v.pipe(v.boolean(), v.description('Whether to mark the release as a prerelease')),
    ),
    tag_message: v.optional(v.pipe(v.string(), v.description('The message for the git tag'))),
    tag_name: v.string(),
    target_commitish: v.optional(
      v.pipe(v.string(), v.description('The target commitish for the release')),
    ),
  }),
  v.description('CreateReleaseOption options when creating a release'),
)

export type CreateReleaseOption = v.InferOutput<typeof CreateReleaseOptionSchema>

export const CreateRepoOptionSchema = v.pipe(
  v.object({
    auto_init: v.optional(
      v.pipe(v.boolean(), v.description('Whether the repository should be auto-initialized?')),
    ),
    default_branch: v.optional(
      v.pipe(
        v.string(),
        v.description('DefaultBranch of the repository (used when initializes and in template)'),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the repository to create')),
    ),
    gitignores: v.optional(v.pipe(v.string(), v.description('Gitignores to use'))),
    issue_labels: v.optional(v.pipe(v.string(), v.description('Label-Set to use'))),
    license: v.optional(v.pipe(v.string(), v.description('License to use'))),
    name: v.pipe(v.string(), v.description('Name of the repository to create')),
    object_format_name: v.optional(
      v.pipe(
        ObjectFormatNameSchema,
        v.description(
          'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
        ),
      ),
    ),
    private: v.optional(v.pipe(v.boolean(), v.description('Whether the repository is private'))),
    readme: v.optional(v.pipe(v.string(), v.description('Readme of the repository to create'))),
    template: v.optional(v.pipe(v.boolean(), v.description('Whether the repository is template'))),
    trust_model: v.optional(
      v.pipe(
        v.picklist(['default', 'collaborator', 'committer', 'collaboratorcommitter']),
        v.description('TrustModel of the repository'),
      ),
    ),
  }),
  v.description('CreateRepoOption options when creating repository'),
)

export type CreateRepoOption = v.InferOutput<typeof CreateRepoOptionSchema>

export const CreateStatusOptionSchema = v.pipe(
  v.partial(
    v.object({
      context: v.pipe(
        v.string(),
        v.description('Context is the unique context identifier for the status'),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description provides a brief description of the status'),
      ),
      state: v.pipe(
        CommitStatusStateSchema,
        v.description(
          'State represents the status state to set (pending, running, success, error, failure, warning, skipped)',
        ),
      ),
      target_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('TargetURL is the URL to link to for more details'),
      ),
    }),
  ),
  v.description(
    'CreateStatusOption holds the information needed to create a new CommitStatus for a Commit',
  ),
)

export type CreateStatusOption = v.InferOutput<typeof CreateStatusOptionSchema>

export const CreateTagOptionSchema = v.pipe(
  v.object({
    message: v.optional(v.pipe(v.string(), v.description('The message to associate with the tag'))),
    tag_name: v.pipe(v.string(), v.description('The name of the tag to create')),
    target: v.optional(
      v.pipe(v.string(), v.description('The target commit SHA or branch name for the tag')),
    ),
  }),
  v.description('CreateTagOption options when creating a tag'),
)

export type CreateTagOption = v.InferOutput<typeof CreateTagOptionSchema>

export const CreateTagProtectionOptionSchema = v.pipe(
  v.partial(
    v.object({
      name_pattern: v.pipe(
        v.string(),
        v.description('The pattern to match tag names for protection'),
      ),
      whitelist_teams: v.pipe(
        v.array(v.string()),
        v.description('List of team names allowed to create/delete protected tags'),
      ),
      whitelist_usernames: v.pipe(
        v.array(v.string()),
        v.description('List of usernames allowed to create/delete protected tags'),
      ),
    }),
  ),
  v.description('CreateTagProtectionOption options for creating a tag protection'),
)

export type CreateTagProtectionOption = v.InferOutput<typeof CreateTagProtectionOptionSchema>

export const CreateTeamOptionSchema = v.pipe(
  v.object({
    can_create_org_repo: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the team can create repositories in the organization'),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('The description of the team'))),
    includes_all_repositories: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the team has access to all repositories in the organization'),
      ),
    ),
    name: v.string(),
    permission: v.optional(
      v.pipe(
        RepoWritePermissionSchema,
        v.description('All units have this permission (read/write/admin)'),
      ),
    ),
    units: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        ),
        v.metadata({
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
    ),
    units_map: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.metadata({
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
    ),
    visibility: v.optional(
      v.pipe(
        TeamVisibilitySchema,
        v.description(
          'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
        ),
      ),
    ),
  }),
  v.description('CreateTeamOption options for creating a team'),
)

export type CreateTeamOption = v.InferOutput<typeof CreateTeamOptionSchema>

export const CreateUserOptionSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'For explicitly setting the user creation timestamp. Useful when users are\nmigrated from other systems. When omitted, the user\'s creation timestamp\nwill be set to "now".',
        ),
      ),
    ),
    email: v.string(),
    full_name: v.optional(v.pipe(v.string(), v.description('The full display name of the user'))),
    login_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'identifier of the user, provided by the external authenticator (if configured)',
        ),
      ),
    ),
    must_change_password: v.optional(
      v.pipe(v.boolean(), v.description('Whether the user must change password on first login')),
    ),
    password: v.optional(v.pipe(v.string(), v.description('The plain text password for the user'))),
    restricted: v.optional(
      v.pipe(v.boolean(), v.description('Whether the user has restricted access privileges')),
    ),
    send_notify: v.optional(
      v.pipe(v.boolean(), v.description('Whether to send welcome notification email to the user')),
    ),
    source_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The authentication source ID to associate with the user'),
      ),
    ),
    username: v.pipe(v.string(), v.description('username of the user')),
    visibility: v.optional(
      v.pipe(
        VisibilityStringSchema,
        v.description('User visibility level: public, limited, or private'),
      ),
    ),
  }),
  v.description('CreateUserOption create user options'),
)

export type CreateUserOption = v.InferOutput<typeof CreateUserOptionSchema>

export const CreateVariableOptionSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the variable to create')),
    ),
    value: v.pipe(v.string(), v.description('Value of the variable to create')),
  }),
  v.description('CreateVariableOption the option when creating variable'),
)

export type CreateVariableOption = v.InferOutput<typeof CreateVariableOptionSchema>

export const CreateWikiPageOptionsSchema = v.pipe(
  v.partial(
    v.object({
      content_base64: v.pipe(v.string(), v.description('content must be base64 encoded')),
      message: v.pipe(v.string(), v.description('optional commit message summarizing the change')),
      title: v.pipe(v.string(), v.description('page title. leave empty to keep unchanged')),
    }),
  ),
  v.description('CreateWikiPageOptions form for creating wiki'),
)

export type CreateWikiPageOptions = v.InferOutput<typeof CreateWikiPageOptionsSchema>

export const CronSchema = v.pipe(
  v.partial(
    v.object({
      exec_times: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of times this cron task has been executed'),
      ),
      name: v.pipe(v.string(), v.description('The name of the cron task')),
      next: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The next scheduled execution time'),
      ),
      prev: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The previous execution time'),
      ),
      schedule: v.pipe(
        v.string(),
        v.description('The cron schedule expression (e.g., "0 0 * * *")'),
      ),
    }),
  ),
  v.description('Cron represents a Cron task'),
)

export type Cron = v.InferOutput<typeof CronSchema>

export const UserMetaSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unique identifier of the user'),
    ),
    login: v.pipe(v.string(), v.description('The username of the user')),
  }),
)

export type UserMeta = v.InferOutput<typeof UserMetaSchema>

export const CurrentAccessTokenSchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the token was created'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unique identifier of the access token'),
    ),
    last_used_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the token was last used'),
    ),
    name: v.pipe(v.string(), v.description('The name of the access token')),
    scopes: v.pipe(v.array(v.string()), v.description('The scopes granted to this access token')),
    user: UserMetaSchema,
  }),
)

export type CurrentAccessToken = v.InferOutput<typeof CurrentAccessTokenSchema>

export const DeleteEmailOptionSchema = v.pipe(
  v.partial(
    v.object({ emails: v.pipe(v.array(v.string()), v.description('email addresses to delete')) }),
  ),
  v.description('DeleteEmailOption options when deleting email addresses'),
)

export type DeleteEmailOption = v.InferOutput<typeof DeleteEmailOptionSchema>

export const DeleteFileOptionsSchema = v.pipe(
  v.object({
    author: v.optional(IdentitySchema),
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
      ),
    ),
    committer: v.optional(IdentitySchema),
    dates: v.optional(CommitDateOptionsSchema),
    force_push: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
      ),
    ),
    new_branch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
      ),
    ),
    sha: v.pipe(v.string(), v.description('the blob ID (SHA) for the file to delete')),
    signoff: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
        ),
      ),
    ),
  }),
  v.description(
    'DeleteFileOptions options for deleting a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  ),
)

export type DeleteFileOptions = v.InferOutput<typeof DeleteFileOptionsSchema>

export const DeployKeySchema = v.partial(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Created is the time when the deploy-key was added'),
    ),
    fingerprint: v.pipe(v.string(), v.description("Fingerprint is the key's fingerprint")),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID is the unique identifier for the deploy-key'),
    ),
    key: v.pipe(v.string(), v.description('Key contains the actual SSH key content')),
    key_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('KeyID is the associated public key ID'),
    ),
    key_type: v.pipe(
      v.picklist(['ssh', 'token']),
      v.description('Type tells whether the key authenticates over SSH or with a token over HTTPS'),
    ),
    read_only: v.pipe(
      v.boolean(),
      v.description('ReadOnly indicates if the key has read-only access'),
    ),
    repository: RepositorySchema,
    title: v.pipe(v.string(), v.description('Title is the human-readable name for the key')),
    token: v.pipe(
      v.string(),
      v.description(
        'Token is the plaintext token of an HTTPS key, only returned when it is created',
      ),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL is the API URL for this deploy-key'),
    ),
  }),
)

export type DeployKey = v.InferOutput<typeof DeployKeySchema>

export const DismissPullReviewOptionsSchema = v.pipe(
  v.partial(v.object({ message: v.string(), priors: v.boolean() })),
  v.description('DismissPullReviewOptions are options to dismiss a pull request review'),
)

export type DismissPullReviewOptions = v.InferOutput<typeof DismissPullReviewOptionsSchema>

export const EditActionRunnerOptionSchema = v.object({ disabled: v.boolean() })

export type EditActionRunnerOption = v.InferOutput<typeof EditActionRunnerOptionSchema>

export const EditAttachmentOptionsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name is the new filename for the attachment')),
    }),
  ),
  v.description('EditAttachmentOptions options for editing attachments'),
)

export type EditAttachmentOptions = v.InferOutput<typeof EditAttachmentOptionsSchema>

export const EditBranchProtectionOptionSchema = v.pipe(
  v.partial(
    v.object({
      approvals_whitelist_teams: v.array(v.string()),
      approvals_whitelist_username: v.array(v.string()),
      block_admin_merge_override: v.boolean(),
      block_on_codeowner_reviews: v.boolean(),
      block_on_official_review_requests: v.boolean(),
      block_on_outdated_branch: v.boolean(),
      block_on_rejected_reviews: v.boolean(),
      bypass_allowlist_teams: v.array(v.string()),
      bypass_allowlist_usernames: v.array(v.string()),
      deletion_allowlist_teams: v.array(v.string()),
      deletion_allowlist_usernames: v.array(v.string()),
      dismiss_stale_approvals: v.boolean(),
      enable_approvals_whitelist: v.boolean(),
      enable_bypass_allowlist: v.boolean(),
      enable_deletion: v.boolean(),
      enable_deletion_allowlist: v.boolean(),
      enable_force_push: v.boolean(),
      enable_force_push_allowlist: v.boolean(),
      enable_merge_whitelist: v.boolean(),
      enable_push: v.boolean(),
      enable_push_whitelist: v.boolean(),
      enable_status_check: v.boolean(),
      force_push_allowlist_deploy_keys: v.boolean(),
      force_push_allowlist_teams: v.array(v.string()),
      force_push_allowlist_usernames: v.array(v.string()),
      ignore_stale_approvals: v.boolean(),
      merge_queue: BranchProtectionMergeQueueOptionSchema,
      merge_whitelist_teams: v.array(v.string()),
      merge_whitelist_usernames: v.array(v.string()),
      priority: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      protected_file_patterns: v.string(),
      push_whitelist_deploy_keys: v.boolean(),
      push_whitelist_teams: v.array(v.string()),
      push_whitelist_usernames: v.array(v.string()),
      require_merge_queue: v.boolean(),
      require_signed_commits: v.boolean(),
      required_approvals: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status_check_contexts: v.array(v.string()),
      unprotected_file_patterns: v.string(),
    }),
  ),
  v.description('EditBranchProtectionOption options for editing a branch protection'),
)

export type EditBranchProtectionOption = v.InferOutput<typeof EditBranchProtectionOptionSchema>

export const EditDeadlineOptionSchema = v.pipe(
  v.partial(
    v.object({
      due_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
        ),
      ),
    }),
  ),
  v.description('EditDeadlineOption options for editing a deadline'),
)

export type EditDeadlineOption = v.InferOutput<typeof EditDeadlineOptionSchema>

export const EditGitHookOptionSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('Content is the new script content for the hook')),
    }),
  ),
  v.description('EditGitHookOption options when modifying one Git hook'),
)

export type EditGitHookOption = v.InferOutput<typeof EditGitHookOptionSchema>

export const EditHookOptionSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('Whether the webhook is active and will be triggered'),
      ),
      authorization_header: v.pipe(
        v.string(),
        v.description(
          'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
        ),
      ),
      branch_filter: v.pipe(
        v.string(),
        v.description(
          'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
        ),
      ),
      config: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Configuration settings for the webhook'),
      ),
      events: v.pipe(
        v.array(v.string()),
        v.description(
          'List of events that trigger this webhook, omitted or empty keeps the current events',
        ),
      ),
      name: v.pipe(v.string(), v.description('Optional human-readable name')),
    }),
  ),
  v.description('EditHookOption options when modify one hook'),
)

export type EditHookOption = v.InferOutput<typeof EditHookOptionSchema>

export const EditIssueCommentOptionSchema = v.pipe(
  v.object({ body: v.pipe(v.string(), v.description('Body is the updated comment text content')) }),
  v.description('EditIssueCommentOption options for editing a comment'),
)

export type EditIssueCommentOption = v.InferOutput<typeof EditIssueCommentOptionSchema>

export const EditIssueOptionSchema = v.pipe(
  v.partial(
    v.object({
      assignee: v.pipe(v.string(), v.description('deprecated'), v.metadata({ deprecated: true })),
      assignees: v.array(v.string()),
      body: v.string(),
      content_version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The current version of the issue content to detect conflicts during editing',
        ),
      ),
      due_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
        ),
      ),
      milestone: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      projects: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('list of project ids to set (replaces existing projects)'),
      ),
      ref: v.string(),
      state: v.string(),
      title: v.string(),
      unset_due_date: v.boolean(),
    }),
  ),
  v.description('EditIssueOption options for editing an issue'),
)

export type EditIssueOption = v.InferOutput<typeof EditIssueOptionSchema>

export const EditLabelOptionSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(v.string(), v.metadata({ examples: ['#00aabb'] })),
      description: v.pipe(
        v.string(),
        v.description("Description provides additional context about the label's purpose"),
      ),
      exclusive: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      is_archived: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      name: v.pipe(v.string(), v.description('Name is the new display name for the label')),
    }),
  ),
  v.description('EditLabelOption options for editing a label'),
)

export type EditLabelOption = v.InferOutput<typeof EditLabelOptionSchema>

export const EditMilestoneOptionSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Description provides updated details about the milestone'),
      ),
      due_on: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
        ),
      ),
      state: v.pipe(
        StateTypeSchema,
        v.description('State indicates the updated state of the milestone'),
      ),
      title: v.pipe(v.string(), v.description('Title is the updated title of the milestone')),
    }),
  ),
  v.description('EditMilestoneOption options for editing a milestone'),
)

export type EditMilestoneOption = v.InferOutput<typeof EditMilestoneOptionSchema>

export const EditOrgOptionSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('The description of the organization')),
      email: v.pipe(
        v.string(),
        v.description('The email address of the organization; use empty string to clear'),
      ),
      full_name: v.pipe(v.string(), v.description('The full display name of the organization')),
      location: v.pipe(v.string(), v.description('The location of the organization')),
      repo_admin_change_team_access: v.pipe(
        v.boolean(),
        v.description('Whether repository administrators can change team access'),
      ),
      visibility: v.pipe(
        VisibilityStringSchema,
        v.description('possible values are `public`, `limited` or `private`'),
      ),
      website: v.pipe(v.string(), v.description('The website URL of the organization')),
    }),
  ),
  v.description('EditOrgOption options for editing an organization'),
)

export type EditOrgOption = v.InferOutput<typeof EditOrgOptionSchema>

export const EditProjectColumnOptionSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
      sorting: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Position of the column within the project, between -128 and 127'),
      ),
      title: v.string(),
    }),
  ),
  v.description('EditProjectColumnOption represents options for editing a project column'),
)

export type EditProjectColumnOption = v.InferOutput<typeof EditProjectColumnOptionSchema>

export const EditProjectOptionSchema = v.pipe(
  v.partial(
    v.object({
      card_type: v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
      description: v.string(),
      state: StateTypeSchema,
      title: v.string(),
    }),
  ),
  v.description('EditProjectOption represents options for editing a project'),
)

export type EditProjectOption = v.InferOutput<typeof EditProjectOptionSchema>

export const EditProjectWorkflowOptionSchema = v.pipe(
  v.partial(
    v.object({
      actions: ProjectWorkflowActionsSchema,
      enabled: v.boolean(),
      filters: ProjectWorkflowFiltersSchema,
    }),
  ),
  v.description(
    'EditProjectWorkflowOption options for editing a project workflow, omitted fields are left unchanged',
  ),
)

export type EditProjectWorkflowOption = v.InferOutput<typeof EditProjectWorkflowOptionSchema>

export const EditPullRequestOptionSchema = v.pipe(
  v.partial(
    v.object({
      allow_maintainer_edit: v.pipe(
        v.boolean(),
        v.description('Whether to allow maintainer edits'),
      ),
      assignee: v.pipe(v.string(), v.description('The new primary assignee username')),
      assignees: v.pipe(v.array(v.string()), v.description('The new list of assignee usernames')),
      base: v.pipe(v.string(), v.description('The new base branch for the pull request')),
      body: v.pipe(v.string(), v.description('The new description body for the pull request')),
      content_version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The current version of the pull request content to detect conflicts during editing',
        ),
      ),
      due_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
        ),
      ),
      labels: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description('The new list of label IDs for the pull request'),
      ),
      milestone: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The new milestone ID for the pull request'),
      ),
      state: v.pipe(v.string(), v.description('The new state for the pull request')),
      title: v.pipe(v.string(), v.description('The new title for the pull request')),
      unset_due_date: v.pipe(v.boolean(), v.description('Whether to remove the current deadline')),
    }),
  ),
  v.description('EditPullRequestOption options when modify pull request'),
)

export type EditPullRequestOption = v.InferOutput<typeof EditPullRequestOptionSchema>

export const EditReactionOptionSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The reaction content (e.g., emoji or reaction type)'),
      ),
    }),
  ),
  v.description('EditReactionOption contain the reaction type'),
)

export type EditReactionOption = v.InferOutput<typeof EditReactionOptionSchema>

export const EditReleaseOptionSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('The new release notes or description')),
      draft: v.pipe(v.boolean(), v.description('Whether to change the draft status')),
      make_latest: v.pipe(
        MakeLatestSchema,
        v.description(
          '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
        ),
      ),
      name: v.pipe(v.string(), v.description('The new display title of the release')),
      prerelease: v.pipe(v.boolean(), v.description('Whether to change the prerelease status')),
      tag_name: v.pipe(v.string(), v.description('The new name of the git tag')),
      target_commitish: v.pipe(
        v.string(),
        v.description('The new target commitish for the release'),
      ),
    }),
  ),
  v.description('EditReleaseOption options when editing a release'),
)

export type EditReleaseOption = v.InferOutput<typeof EditReleaseOptionSchema>

export const EditRepoOptionSchema = v.pipe(
  v.partial(
    v.object({
      allow_fast_forward_only_merge: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
        ),
      ),
      allow_manual_merge: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
        ),
      ),
      allow_merge_commits: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
        ),
      ),
      allow_merge_update: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
        ),
      ),
      allow_rebase: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
        ),
      ),
      allow_rebase_explicit: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
        ),
      ),
      allow_rebase_update: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
        ),
      ),
      allow_squash_merge: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
        ),
      ),
      archived: v.pipe(v.boolean(), v.description('set to `true` to archive this repository.')),
      autodetect_manual_merge: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
        ),
      ),
      default_allow_maintainer_edit: v.pipe(
        v.boolean(),
        v.description('set to `true` to allow edits from maintainers by default'),
      ),
      default_branch: v.pipe(
        v.string(),
        v.description('sets the default branch for this repository.'),
      ),
      default_delete_branch_after_merge: v.pipe(
        v.boolean(),
        v.description('set to `true` to delete pr branch after merge by default'),
      ),
      default_merge_style: v.pipe(
        v.string(),
        v.description(
          'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
        ),
      ),
      default_update_style: v.pipe(
        v.string(),
        v.description('set to an update style to be used by this repository: "merge" or "rebase".'),
      ),
      description: v.pipe(v.string(), v.description('a short description of the repository.')),
      enable_prune: v.pipe(
        v.boolean(),
        v.description('enable prune - remove obsolete remote-tracking references when mirroring'),
      ),
      external_tracker: ExternalTrackerSchema,
      external_wiki: ExternalWikiSchema,
      has_actions: v.pipe(
        v.boolean(),
        v.description('either `true` to enable actions unit, or `false` to disable them.'),
      ),
      has_code: v.pipe(
        v.boolean(),
        v.description('either `true` to enable code for this repository or `false` to disable it.'),
      ),
      has_issues: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to enable issues for this repository or `false` to disable them.',
        ),
      ),
      has_packages: v.pipe(
        v.boolean(),
        v.description('either `true` to enable packages unit, or `false` to disable them.'),
      ),
      has_projects: v.pipe(
        v.boolean(),
        v.description('either `true` to enable project unit, or `false` to disable them.'),
      ),
      has_pull_requests: v.pipe(
        v.boolean(),
        v.description('either `true` to allow pull requests, or `false` to prevent pull request.'),
      ),
      has_releases: v.pipe(
        v.boolean(),
        v.description('either `true` to enable releases unit, or `false` to disable them.'),
      ),
      has_wiki: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to enable the wiki for this repository or `false` to disable it.',
        ),
      ),
      ignore_whitespace_conflicts: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
        ),
      ),
      internal_tracker: InternalTrackerSchema,
      mirror_interval: v.pipe(
        v.string(),
        v.description('set to a string like `8h30m0s` to set the mirror interval time'),
      ),
      mirror_password: v.pipe(
        v.string(),
        v.description('authentication password for the remote repository (mirrors)'),
      ),
      mirror_token: v.pipe(
        v.string(),
        v.description('authentication token for the remote repository (mirrors)'),
      ),
      mirror_username: v.pipe(
        v.string(),
        v.description('authentication username for the remote repository (mirrors)'),
      ),
      name: v.pipe(v.string(), v.description('name of the repository')),
      private: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
        ),
      ),
      projects_mode: v.pipe(
        v.string(),
        v.description(
          '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
        ),
      ),
      pull_requests_creation_restriction: v.pipe(
        v.string(),
        v.description(
          'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
        ),
      ),
      squash_merge_commit_message: v.pipe(
        v.string(),
        v.description(
          'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
        ),
      ),
      template: v.pipe(
        v.boolean(),
        v.description(
          'either `true` to make this repository a template or `false` to make it a normal repository',
        ),
      ),
      website: v.pipe(
        v.string(),
        v.description('a URL with more information about the repository.'),
      ),
    }),
  ),
  v.description("EditRepoOption options when editing a repository's properties"),
)

export type EditRepoOption = v.InferOutput<typeof EditRepoOptionSchema>

export const EditTagProtectionOptionSchema = v.pipe(
  v.partial(
    v.object({
      name_pattern: v.pipe(
        v.string(),
        v.description('The pattern to match tag names for protection'),
      ),
      whitelist_teams: v.pipe(
        v.array(v.string()),
        v.description('List of team names allowed to create/delete protected tags'),
      ),
      whitelist_usernames: v.pipe(
        v.array(v.string()),
        v.description('List of usernames allowed to create/delete protected tags'),
      ),
    }),
  ),
  v.description('EditTagProtectionOption options for editing a tag protection'),
)

export type EditTagProtectionOption = v.InferOutput<typeof EditTagProtectionOptionSchema>

export const EditTeamOptionSchema = v.pipe(
  v.object({
    can_create_org_repo: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the team can create repositories in the organization'),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('The description of the team'))),
    includes_all_repositories: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the team has access to all repositories in the organization'),
      ),
    ),
    name: v.string(),
    permission: v.optional(
      v.pipe(
        RepoWritePermissionSchema,
        v.description('All units have this permission (read/write/admin)'),
      ),
    ),
    units: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        ),
        v.metadata({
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
    ),
    units_map: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.metadata({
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
    ),
    visibility: v.optional(
      v.pipe(
        TeamVisibilitySchema,
        v.description(
          'Team visibility within the organization. When omitted, visibility is\nleft unchanged.',
        ),
      ),
    ),
  }),
  v.description('EditTeamOption options for editing a team'),
)

export type EditTeamOption = v.InferOutput<typeof EditTeamOptionSchema>

export const EditUserOptionSchema = v.pipe(
  v.object({
    active: v.optional(v.pipe(v.boolean(), v.description('Whether the user account is active'))),
    admin: v.optional(
      v.pipe(v.boolean(), v.description('Whether the user has administrator privileges')),
    ),
    allow_create_organization: v.optional(
      v.pipe(v.boolean(), v.description('Whether the user can create organizations')),
    ),
    allow_git_hook: v.optional(
      v.pipe(v.boolean(), v.description('Whether the user can use Git hooks')),
    ),
    allow_import_local: v.optional(
      v.pipe(v.boolean(), v.description('Whether the user can import local repositories')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description("The user's personal description or bio")),
    ),
    email: v.optional(
      v.pipe(v.pipe(v.string(), v.email()), v.description('The email address of the user')),
    ),
    full_name: v.optional(v.pipe(v.string(), v.description('The full display name of the user'))),
    location: v.optional(v.pipe(v.string(), v.description("The user's location or address"))),
    login_name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'identifier of the user, provided by the external authenticator (if configured)',
        ),
      ),
    ),
    max_repo_creation: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Maximum number of repositories the user can create'),
      ),
    ),
    must_change_password: v.optional(
      v.pipe(v.boolean(), v.description('Whether the user must change password on next login')),
    ),
    password: v.optional(v.pipe(v.string(), v.description('The plain text password for the user'))),
    prohibit_login: v.optional(
      v.pipe(v.boolean(), v.description('Whether the user is prohibited from logging in')),
    ),
    restricted: v.optional(
      v.pipe(v.boolean(), v.description('Whether the user has restricted access privileges')),
    ),
    source_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The authentication source ID to associate with the user'),
    ),
    type: v.optional(v.pipe(UserTypeStringSchema, v.description('The user type'))),
    visibility: v.optional(
      v.pipe(
        VisibilityStringSchema,
        v.description('User visibility level: public, limited, or private'),
      ),
    ),
    website: v.optional(v.pipe(v.string(), v.description("The user's personal website URL"))),
  }),
  v.description('EditUserOption edit user options'),
)

export type EditUserOption = v.InferOutput<typeof EditUserOptionSchema>

export const EmailSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.pipe(v.string(), v.email()), v.description('The email address')),
      primary: v.pipe(v.boolean(), v.description('Whether this is the primary email address')),
      user_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the user who owns this email'),
      ),
      username: v.pipe(v.string(), v.description('username of the user')),
      verified: v.pipe(v.boolean(), v.description('Whether the email address has been verified')),
    }),
  ),
  v.description('Email an email address belonging to a user'),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const FileCommitResponseSchema = v.partial(
  v.object({
    author: CommitUserSchema,
    committer: CommitUserSchema,
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Created is the time when the commit was created'),
    ),
    html_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('HTMLURL is the web URL for viewing this commit'),
    ),
    message: v.pipe(v.string(), v.description('Message is the commit message')),
    parents: v.pipe(
      v.array(CommitMetaSchema),
      v.description('Parents contains parent commit metadata'),
    ),
    sha: v.pipe(v.string(), v.description('SHA is the commit SHA hash')),
    tree: CommitMetaSchema,
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('URL is the API URL for the commit')),
  }),
)

export type FileCommitResponse = v.InferOutput<typeof FileCommitResponseSchema>

export const FileDeleteResponseSchema = v.pipe(
  v.partial(
    v.object({
      commit: FileCommitResponseSchema,
      content: v.pipe(v.any(), v.description('Content is always null for delete operations')),
      verification: PayloadCommitVerificationSchema,
    }),
  ),
  v.description("FileDeleteResponse contains information about a repo's file that was deleted"),
)

export type FileDeleteResponse = v.InferOutput<typeof FileDeleteResponseSchema>

export const FileResponseSchema = v.pipe(
  v.partial(
    v.object({
      commit: FileCommitResponseSchema,
      content: ContentsResponseSchema,
      verification: PayloadCommitVerificationSchema,
    }),
  ),
  v.description("FileResponse contains information about a repo's file"),
)

export type FileResponse = v.InferOutput<typeof FileResponseSchema>

export const FilesResponseSchema = v.pipe(
  v.partial(
    v.object({
      commit: FileCommitResponseSchema,
      files: v.pipe(
        v.array(ContentsResponseSchema),
        v.description('Files contains the list of file contents and metadata'),
      ),
      verification: PayloadCommitVerificationSchema,
    }),
  ),
  v.description('FilesResponse contains information about multiple files from a repo'),
)

export type FilesResponse = v.InferOutput<typeof FilesResponseSchema>

export const GPGKeyEmailSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('The email address associated with the GPG key')),
      verified: v.pipe(v.boolean(), v.description('Whether the email address has been verified')),
    }),
  ),
  v.description('GPGKeyEmail an email attached to a GPGKey'),
)

export type GPGKeyEmail = v.InferOutput<typeof GPGKeyEmailSchema>

type GPGKeyType = {
  can_certify?: boolean | undefined
  can_encrypt_comms?: boolean | undefined
  can_encrypt_storage?: boolean | undefined
  can_sign?: boolean | undefined
  created_at?: string | undefined
  emails?: v.InferOutput<typeof GPGKeyEmailSchema>[] | undefined
  expires_at?: string | undefined
  id?: number | undefined
  key_id?: string | undefined
  primary_key_id?: string | undefined
  public_key?: string | undefined
  subkeys?: GPGKeyType[] | undefined
  verified?: boolean | undefined
}

export const GPGKeySchema: v.GenericSchema<GPGKeyType> = v.pipe(
  v.partial(
    v.object({
      can_certify: v.pipe(
        v.boolean(),
        v.description('Whether the key can be used for certification'),
      ),
      can_encrypt_comms: v.pipe(
        v.boolean(),
        v.description('Whether the key can be used for encrypting communications'),
      ),
      can_encrypt_storage: v.pipe(
        v.boolean(),
        v.description('Whether the key can be used for encrypting storage'),
      ),
      can_sign: v.pipe(v.boolean(), v.description('Whether the key can be used for signing')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the GPG key was created'),
      ),
      emails: v.pipe(
        v.array(GPGKeyEmailSchema),
        v.description('List of email addresses associated with this GPG key'),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the GPG key expires'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the GPG key'),
      ),
      key_id: v.pipe(v.string(), v.description('The key ID of the GPG key')),
      primary_key_id: v.pipe(v.string(), v.description('The primary key ID of the GPG key')),
      public_key: v.pipe(v.string(), v.description('The public key content in armored format')),
      subkeys: v.pipe(
        v.array(v.lazy(() => GPGKeySchema)),
        v.description('List of subkeys of this GPG key'),
      ),
      verified: v.pipe(v.boolean(), v.description('Whether the GPG key has been verified')),
    }),
  ),
  v.description('GPGKey a user GPG key to sign commit and tag in repository'),
)

export type GPGKey = v.InferOutput<typeof GPGKeySchema>

export const GeneralAPISettingsSchema = v.pipe(
  v.partial(
    v.object({
      default_git_trees_per_page: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('DefaultGitTreesPerPage is the default number of Git tree items per page'),
      ),
      default_max_blob_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('DefaultMaxBlobSize is the default maximum blob size for API responses'),
      ),
      default_max_response_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('DefaultMaxResponseSize is the default maximum response size'),
      ),
      default_paging_num: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('DefaultPagingNum is the default number of items per page'),
      ),
      max_response_items: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('MaxResponseItems is the maximum number of items returned in API responses'),
      ),
    }),
  ),
  v.description('GeneralAPISettings contains global api settings exposed by it'),
)

export type GeneralAPISettings = v.InferOutput<typeof GeneralAPISettingsSchema>

export const GeneralAttachmentSettingsSchema = v.pipe(
  v.partial(
    v.object({
      allowed_types: v.pipe(
        v.string(),
        v.description('AllowedTypes contains the allowed file types for attachments'),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Enabled indicates if file attachments are enabled'),
      ),
      max_files: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('MaxFiles is the maximum number of files per attachment'),
      ),
      max_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('MaxSize is the maximum size for individual attachments'),
      ),
    }),
  ),
  v.description('GeneralAttachmentSettings contains global Attachment settings exposed by API'),
)

export type GeneralAttachmentSettings = v.InferOutput<typeof GeneralAttachmentSettingsSchema>

export const GeneralRepoSettingsSchema = v.pipe(
  v.partial(
    v.object({
      http_git_disabled: v.pipe(
        v.boolean(),
        v.description('HTTPGitDisabled indicates if HTTP Git operations are disabled'),
      ),
      lfs_disabled: v.pipe(
        v.boolean(),
        v.description('LFSDisabled indicates if Git LFS support is disabled'),
      ),
      migrations_disabled: v.pipe(
        v.boolean(),
        v.description('MigrationsDisabled indicates if repository migrations are disabled'),
      ),
      mirrors_disabled: v.pipe(
        v.boolean(),
        v.description('MirrorsDisabled indicates if repository mirroring is disabled'),
      ),
      stars_disabled: v.pipe(
        v.boolean(),
        v.description('StarsDisabled indicates if repository starring is disabled'),
      ),
      time_tracking_disabled: v.pipe(
        v.boolean(),
        v.description('TimeTrackingDisabled indicates if time tracking is disabled'),
      ),
    }),
  ),
  v.description('GeneralRepoSettings contains global repository settings exposed by API'),
)

export type GeneralRepoSettings = v.InferOutput<typeof GeneralRepoSettingsSchema>

export const GeneralUISettingsSchema = v.pipe(
  v.partial(
    v.object({
      allowed_reactions: v.pipe(
        v.array(v.string()),
        v.description('AllowedReactions contains the list of allowed emoji reactions'),
      ),
      custom_emojis: v.pipe(
        v.array(v.string()),
        v.description('CustomEmojis contains the list of custom emojis'),
      ),
      default_theme: v.pipe(v.string(), v.description('DefaultTheme is the default UI theme')),
    }),
  ),
  v.description('GeneralUISettings contains global ui settings exposed by API'),
)

export type GeneralUISettings = v.InferOutput<typeof GeneralUISettingsSchema>

export const GenerateRepoOptionSchema = v.pipe(
  v.object({
    avatar: v.optional(v.pipe(v.boolean(), v.description('include avatar of the template repo'))),
    default_branch: v.optional(
      v.pipe(v.string(), v.description('Default branch of the new repository')),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the repository to create')),
    ),
    git_content: v.optional(
      v.pipe(v.boolean(), v.description('include git content of default branch in template repo')),
    ),
    git_hooks: v.optional(v.pipe(v.boolean(), v.description('include git hooks in template repo'))),
    labels: v.optional(v.pipe(v.boolean(), v.description('include labels in template repo'))),
    name: v.string(),
    owner: v.pipe(
      v.string(),
      v.description(
        "the organization's name or individual user's name who will own the new repository",
      ),
    ),
    private: v.optional(v.pipe(v.boolean(), v.description('Whether the repository is private'))),
    protected_branch: v.optional(
      v.pipe(v.boolean(), v.description('include protected branches in template repo')),
    ),
    topics: v.optional(v.pipe(v.boolean(), v.description('include topics in template repo'))),
    webhooks: v.optional(v.pipe(v.boolean(), v.description('include webhooks in template repo'))),
  }),
  v.description('GenerateRepoOption options when creating a repository using a template'),
)

export type GenerateRepoOption = v.InferOutput<typeof GenerateRepoOptionSchema>

export const GetFilesOptionsSchema = v.pipe(
  v.partial(
    v.object({
      files: v.pipe(
        v.array(v.string()),
        v.description('Files is the list of file paths to retrieve'),
      ),
    }),
  ),
  v.description('GetFilesOptions options for retrieving metadate and content of multiple files'),
)

export type GetFilesOptions = v.InferOutput<typeof GetFilesOptionsSchema>

export const GitBlobResponseSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The content of the git blob (may be base64 encoded)'),
      ),
      encoding: v.pipe(
        v.string(),
        v.description('The encoding used for the content (e.g., "base64")'),
      ),
      lfs_oid: v.pipe(v.string(), v.description('The LFS object ID if this blob is stored in LFS')),
      lfs_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The size of the LFS object if this blob is stored in LFS'),
      ),
      sha: v.pipe(v.string(), v.description('The SHA hash of the git blob')),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The size of the git blob in bytes'),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to access this git blob')),
    }),
  ),
  v.description('GitBlobResponse represents a git blob'),
)

export type GitBlobResponse = v.InferOutput<typeof GitBlobResponseSchema>

export const GitEntrySchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(v.string(), v.description('Mode is the file mode (permissions)')),
      path: v.pipe(v.string(), v.description('Path is the file or directory path')),
      sha: v.pipe(v.string(), v.description('SHA is the Git object SHA')),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Size is the file size in bytes'),
      ),
      type: v.pipe(
        v.string(),
        v.description('Type indicates if this is a file, directory, or symlink'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL is the API URL for this tree entry'),
      ),
    }),
  ),
  v.description('GitEntry represents a git tree'),
)

export type GitEntry = v.InferOutput<typeof GitEntrySchema>

export const GitHookSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('Content contains the script content of the hook')),
      is_active: v.pipe(v.boolean(), v.description('IsActive indicates if the hook is active')),
      name: v.pipe(v.string(), v.description('Name is the name of the Git hook')),
    }),
  ),
  v.description('GitHook represents a Git repository hook'),
)

export type GitHook = v.InferOutput<typeof GitHookSchema>

export const GitObjectSchema = v.partial(
  v.object({
    sha: v.pipe(v.string(), v.description('The SHA hash of the Git object')),
    type: v.pipe(
      v.string(),
      v.description('The type of the Git object (e.g., commit, tag, tree, blob)'),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to access this Git object')),
  }),
)

export type GitObject = v.InferOutput<typeof GitObjectSchema>

export const GitTreeResponseSchema = v.pipe(
  v.partial(
    v.object({
      page: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Page is the current page number for pagination'),
      ),
      sha: v.pipe(v.string(), v.description('SHA is the tree object SHA')),
      total_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('TotalCount is the total number of entries in the tree'),
      ),
      tree: v.pipe(
        v.array(GitEntrySchema),
        v.description('Entries contains the tree entries (files and directories)'),
      ),
      truncated: v.pipe(
        v.boolean(),
        v.description('Truncated indicates if the response was truncated due to size'),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('URL is the API URL for this tree')),
    }),
  ),
  v.description('GitTreeResponse returns a git tree'),
)

export type GitTreeResponse = v.InferOutput<typeof GitTreeResponseSchema>

export const GitignoreTemplateInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name is the name of the gitignore template')),
      source: v.pipe(
        v.string(),
        v.description('Source contains the content of the gitignore template'),
      ),
    }),
  ),
  v.description('GitignoreTemplateInfo name and text of a gitignore template'),
)

export type GitignoreTemplateInfo = v.InferOutput<typeof GitignoreTemplateInfoSchema>

export const HookSchema = v.pipe(
  v.partial(
    v.object({
      active: v.pipe(
        v.boolean(),
        v.description('Whether the webhook is active and will be triggered'),
      ),
      authorization_header: v.pipe(
        v.string(),
        v.description('Authorization header to include in webhook requests'),
      ),
      branch_filter: v.pipe(
        v.string(),
        v.description('Branch filter pattern to determine which branches trigger the webhook'),
      ),
      config: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Configuration settings for the webhook'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the webhook was created'),
      ),
      events: v.pipe(
        v.array(v.string()),
        v.description('List of events that trigger this webhook'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the webhook'),
      ),
      name: v.pipe(v.string(), v.description('Optional human-readable name for the webhook')),
      type: v.pipe(
        v.string(),
        v.description('The type of the webhook (e.g., gitea, slack, discord)'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the webhook was last updated'),
      ),
    }),
  ),
  v.description('Hook a hook is a web hook when one repository changed'),
)

export type Hook = v.InferOutput<typeof HookSchema>

export const HookDeliveryRequestSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('The body sent with the delivery')),
      headers: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The headers sent with the delivery'),
      ),
      http_method: v.pipe(v.string(), v.description('The HTTP method used for the delivery')),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL the delivery was sent to')),
    }),
  ),
  v.description('HookDeliveryRequest represents the request information of a webhook delivery'),
)

export type HookDeliveryRequest = v.InferOutput<typeof HookDeliveryRequestSchema>

export const HookDeliveryResponseSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('The body received in the response')),
      headers: v.pipe(
        v.record(v.string(), v.string()),
        v.description('The headers received in the response'),
      ),
      status: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The HTTP status code of the response'),
      ),
    }),
  ),
  v.description('HookDeliveryResponse represents the response information of a webhook delivery'),
)

export type HookDeliveryResponse = v.InferOutput<typeof HookDeliveryResponseSchema>

export const HookDeliverySchema = v.pipe(
  v.partial(
    v.object({
      delivered_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the delivery was sent'),
      ),
      event_type: v.pipe(v.string(), v.description('The event type that triggered this delivery')),
      is_delivered: v.pipe(v.boolean(), v.description('Whether the delivery has been sent')),
      is_succeeded: v.pipe(
        v.boolean(),
        v.description('Whether the delivery was successful (2xx response)'),
      ),
      request: HookDeliveryRequestSchema,
      response: HookDeliveryResponseSchema,
      uuid: v.pipe(v.string(), v.description('The unique identifier of the delivery')),
    }),
  ),
  v.description('HookDelivery represents a single delivery attempt for a webhook'),
)

export type HookDelivery = v.InferOutput<typeof HookDeliverySchema>

export const LabelSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(v.string(), v.metadata({ examples: ['00aabb'] })),
      description: v.pipe(
        v.string(),
        v.description("Description provides additional context about the label's purpose"),
      ),
      exclusive: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID is the unique identifier for the label'),
      ),
      is_archived: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      name: v.pipe(v.string(), v.description('Name is the display name of the label')),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL is the API endpoint for accessing this label'),
      ),
    }),
  ),
  v.description('Label a label to an issue or a pr'),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const MilestoneSchema = v.pipe(
  v.partial(
    v.object({
      closed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      closed_issues: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ClosedIssues is the number of closed issues in this milestone'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('Description provides details about the milestone'),
      ),
      due_on: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID is the unique identifier for the milestone'),
      ),
      open_issues: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('OpenIssues is the number of open issues in this milestone'),
      ),
      state: v.pipe(
        StateTypeSchema,
        v.description('State indicates if the milestone is open or closed'),
      ),
      title: v.pipe(v.string(), v.description('Title is the title of the milestone')),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('Milestone is a collection of issues on one repository'),
)

export type Milestone = v.InferOutput<typeof MilestoneSchema>

export const ProjectSchema = v.pipe(
  v.partial(
    v.object({
      card_type: v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
      closed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      creator: UserSchema,
      creator_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Deprecated: use Creator instead'),
        v.metadata({ deprecated: true }),
      ),
      description: v.string(),
      html_url: v.pipe(v.string(), v.url()),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      is_closed: v.pipe(
        v.boolean(),
        v.description('Deprecated: use State instead'),
        v.metadata({ deprecated: true }),
      ),
      num_closed_issues: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      num_issues: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      num_open_issues: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      owner_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      repo_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      state: StateTypeSchema,
      template_type: v.pipe(
        v.string(),
        v.description('Template type: "none", "basic_kanban" or "bug_triage"'),
      ),
      title: v.string(),
      type: v.pipe(
        v.string(),
        v.description('Project type: "individual", "repository" or "organization"'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('null only for legacy rows that carry no update timestamp'),
      ),
    }),
  ),
  v.description(
    'Projects track issues and pull requests, standalone note cards are not supported.',
  ),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const PullRequestMetaSchema = v.pipe(
  v.partial(
    v.object({
      draft: v.boolean(),
      html_url: v.pipe(v.string(), v.url()),
      merged: v.boolean(),
      merged_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('PullRequestMeta PR info if an issue is a PR'),
)

export type PullRequestMeta = v.InferOutput<typeof PullRequestMetaSchema>

export const RepositoryMetaSchema = v.pipe(
  v.partial(
    v.object({
      full_name: v.string(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.string(),
      owner: v.string(),
    }),
  ),
  v.description('RepositoryMeta basic repository information'),
)

export type RepositoryMeta = v.InferOutput<typeof RepositoryMetaSchema>

export const IssueSchema = v.pipe(
  v.partial(
    v.object({
      assets: v.array(AttachmentSchema),
      assignee: UserSchema,
      assignees: v.array(UserSchema),
      body: v.string(),
      closed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      comments: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      content_version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The version of the issue content for optimistic locking'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      due_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      html_url: v.pipe(v.string(), v.url()),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      is_locked: v.boolean(),
      labels: v.array(LabelSchema),
      milestone: MilestoneSchema,
      number: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pin_order: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      projects: v.array(ProjectSchema),
      pull_request: PullRequestMetaSchema,
      ref: v.string(),
      repository: RepositoryMetaSchema,
      state: StateTypeSchema,
      time_estimate: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      title: v.string(),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.pipe(v.string(), v.url()),
      user: UserSchema,
    }),
  ),
  v.description('Issue represents an issue in a repository'),
)

export type Issue = v.InferOutput<typeof IssueSchema>

export const IssueAssigneesOptionSchema = v.pipe(
  v.partial(v.object({ assignees: v.array(v.string()) })),
  v.description('IssueAssigneesOption options for adding/removing issue assignees'),
)

export type IssueAssigneesOption = v.InferOutput<typeof IssueAssigneesOptionSchema>

export const IssueConfigContactLinkSchema = v.partial(
  v.object({ about: v.string(), name: v.string(), url: v.pipe(v.string(), v.url()) }),
)

export type IssueConfigContactLink = v.InferOutput<typeof IssueConfigContactLinkSchema>

export const IssueConfigSchema = v.partial(
  v.object({
    blank_issues_enabled: v.boolean(),
    contact_links: v.array(IssueConfigContactLinkSchema),
  }),
)

export type IssueConfig = v.InferOutput<typeof IssueConfigSchema>

export const IssueConfigValidationSchema = v.partial(
  v.object({ message: v.string(), valid: v.boolean() }),
)

export type IssueConfigValidation = v.InferOutput<typeof IssueConfigValidationSchema>

export const IssueDeadlineSchema = v.pipe(
  v.partial(
    v.object({
      due_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('IssueDeadline represents an issue deadline'),
)

export type IssueDeadline = v.InferOutput<typeof IssueDeadlineSchema>

export const IssueFormFieldSchema = v.pipe(
  v.partial(
    v.object({
      attributes: v.record(v.string(), v.any()),
      id: v.string(),
      type: v.picklist(['markdown', 'textarea', 'input', 'dropdown', 'checkboxes']),
      validations: v.record(v.string(), v.any()),
      visible: v.array(v.picklist(['form', 'content'])),
    }),
  ),
  v.description('IssueFormField represents a form field'),
)

export type IssueFormField = v.InferOutput<typeof IssueFormFieldSchema>

export const IssueLabelsOptionSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.array(v.any()),
        v.description(
          'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
        ),
      ),
    }),
  ),
  v.description('IssueLabelsOption a collection of labels'),
)

export type IssueLabelsOption = v.InferOutput<typeof IssueLabelsOptionSchema>

export const IssueMetaSchema = v.pipe(
  v.partial(
    v.object({
      index: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      owner: v.pipe(v.string(), v.description("owner of the issue's repo")),
      repo: v.string(),
    }),
  ),
  v.description('IssueMeta basic issue information'),
)

export type IssueMeta = v.InferOutput<typeof IssueMetaSchema>

export const IssueTemplateStringSliceSchema = v.array(v.string())

export type IssueTemplateStringSlice = v.InferOutput<typeof IssueTemplateStringSliceSchema>

export const IssueTemplateSchema = v.pipe(
  v.partial(
    v.object({
      about: v.string(),
      assignees: IssueTemplateStringSliceSchema,
      body: v.array(IssueFormFieldSchema),
      content: v.string(),
      file_name: v.string(),
      labels: IssueTemplateStringSliceSchema,
      name: v.string(),
      ref: v.string(),
      title: v.string(),
    }),
  ),
  v.description('IssueTemplate represents an issue template for a repository'),
)

export type IssueTemplate = v.InferOutput<typeof IssueTemplateSchema>

export const LabelTemplateSchema = v.pipe(
  v.partial(
    v.object({
      color: v.pipe(v.string(), v.metadata({ examples: ['00aabb'] })),
      description: v.pipe(
        v.string(),
        v.description("Description provides additional context about the label template's purpose"),
      ),
      exclusive: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      name: v.pipe(v.string(), v.description('Name is the display name of the label template')),
    }),
  ),
  v.description('LabelTemplate info of a Label template'),
)

export type LabelTemplate = v.InferOutput<typeof LabelTemplateSchema>

export const LicenseTemplateInfoSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('Body contains the full text of the license')),
      implementation: v.pipe(
        v.string(),
        v.description('Implementation contains license implementation details'),
      ),
      key: v.pipe(
        v.string(),
        v.description('Key is the unique identifier for the license template'),
      ),
      name: v.pipe(v.string(), v.description('Name is the display name of the license')),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL is the reference URL for the license'),
      ),
    }),
  ),
  v.description('LicensesInfo contains information about a License'),
)

export type LicenseTemplateInfo = v.InferOutput<typeof LicenseTemplateInfoSchema>

export const LicensesTemplateListEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description('Key is the unique identifier for the license template'),
      ),
      name: v.pipe(v.string(), v.description('Name is the display name of the license')),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL is the reference URL for the license'),
      ),
    }),
  ),
  v.description('LicensesListEntry is used for the API'),
)

export type LicensesTemplateListEntry = v.InferOutput<typeof LicensesTemplateListEntrySchema>

export const LockIssueOptionSchema = v.pipe(
  v.partial(v.object({ lock_reason: v.string() })),
  v.description('LockIssueOption options to lock an issue'),
)

export type LockIssueOption = v.InferOutput<typeof LockIssueOptionSchema>

export const MarkdownOptionSchema = v.pipe(
  v.partial(
    v.object({
      Context: v.pipe(
        v.string(),
        v.description(
          'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
        ),
      ),
      Mode: v.pipe(v.string(), v.description('Mode to render (markdown, comment, wiki, file)')),
      Text: v.pipe(v.string(), v.description('Text markdown to render')),
      Wiki: v.pipe(v.boolean(), v.description('Is it a wiki page? (use mode=wiki instead)')),
    }),
  ),
  v.description('MarkdownOption markdown options'),
)

export type MarkdownOption = v.InferOutput<typeof MarkdownOptionSchema>

export const MarkupOptionSchema = v.pipe(
  v.partial(
    v.object({
      Context: v.pipe(
        v.string(),
        v.description(
          'URL path for rendering issue, media and file links\nExpected format: /subpath/{user}/{repo}/src/{branch, commit, tag}/{identifier/path}/{file/dir}',
        ),
      ),
      FilePath: v.pipe(v.string(), v.description('File path for detecting extension in file mode')),
      Mode: v.pipe(v.string(), v.description('Mode to render (markdown, comment, wiki, file)')),
      Text: v.pipe(v.string(), v.description('Text markup to render')),
      Wiki: v.pipe(v.boolean(), v.description('Is it a wiki page? (use mode=wiki instead)')),
    }),
  ),
  v.description('MarkupOption markup options'),
)

export type MarkupOption = v.InferOutput<typeof MarkupOptionSchema>

export const MergePullRequestOptionSchema = v.pipe(
  v.object({
    delete_branch_after_merge: v.optional(v.boolean()),
    do: v.picklist([
      'merge',
      'rebase',
      'rebase-merge',
      'squash',
      'fast-forward-only',
      'manually-merged',
    ]),
    force_merge: v.optional(v.boolean()),
    head_commit_id: v.optional(v.string()),
    merge_commit_id: v.optional(v.string()),
    merge_message_field: v.optional(v.string()),
    merge_title_field: v.optional(v.string()),
    merge_when_checks_succeed: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
        ),
      ),
    ),
  }),
  v.description('MergePullRequestForm form for merging Pull Request'),
)

export type MergePullRequestOption = v.InferOutput<typeof MergePullRequestOptionSchema>

export const MergeQueueEntrySchema = v.pipe(
  v.partial(
    v.object({
      base_branch: v.pipe(v.string(), v.description('Branch the pull request merges into')),
      enqueued_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      enqueuer: UserSchema,
      head_sha: v.pipe(
        v.string(),
        v.description('Head commit of the pull request when it was added'),
      ),
      jump: v.pipe(
        v.boolean(),
        v.description('Whether the pull request jumped to the front of the queue'),
      ),
      merge_group_head_ref: v.pipe(
        v.string(),
        v.description('Ref of the queue commit, empty until it is built'),
      ),
      merge_group_head_sha: v.pipe(
        v.string(),
        v.description('Queue commit testing the pull request, empty until it is built'),
      ),
      position: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Position in the queue, starting at 1'),
      ),
      pull_request_index: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Index of the pull request'),
      ),
      state: v.pipe(
        v.picklist(['queued', 'awaiting_checks', 'mergeable', 'unmergeable']),
        v.description('queued, awaiting_checks, mergeable or unmergeable'),
      ),
    }),
  ),
  v.description('MergeQueueEntry is a pull request waiting in a merge queue'),
)

export type MergeQueueEntry = v.InferOutput<typeof MergeQueueEntrySchema>

export const MergeUpstreamRequestSchema = v.partial(
  v.object({ branch: v.string(), ff_only: v.boolean() }),
)

export type MergeUpstreamRequest = v.InferOutput<typeof MergeUpstreamRequestSchema>

export const MergeUpstreamResponseSchema = v.partial(v.object({ merge_type: v.string() }))

export type MergeUpstreamResponse = v.InferOutput<typeof MergeUpstreamResponseSchema>

export const MigrateRepoOptionsSchema = v.pipe(
  v.object({
    auth_password: v.optional(v.string()),
    auth_token: v.optional(v.string()),
    auth_username: v.optional(v.string()),
    aws_access_key_id: v.optional(v.string()),
    aws_secret_access_key: v.optional(v.string()),
    clone_addr: v.string(),
    description: v.optional(v.string()),
    issues: v.optional(v.boolean()),
    labels: v.optional(v.boolean()),
    lfs: v.optional(v.boolean()),
    lfs_endpoint: v.optional(v.string()),
    milestones: v.optional(v.boolean()),
    mirror: v.optional(v.boolean()),
    mirror_interval: v.optional(v.string()),
    private: v.optional(v.boolean()),
    pull_requests: v.optional(v.boolean()),
    releases: v.optional(v.boolean()),
    repo_name: v.string(),
    repo_owner: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "the organization's name or individual user's name who will own the migrated repository",
        ),
      ),
    ),
    service: v.optional(
      v.picklist([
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
    uid: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('deprecated (only for backwards compatibility, use repo_owner instead)'),
        v.metadata({ deprecated: true }),
      ),
    ),
    wiki: v.optional(v.boolean()),
  }),
  v.description(
    "MigrateRepoOptions options for migrating repository's\nthis is used to interact with api v1",
  ),
)

export type MigrateRepoOptions = v.InferOutput<typeof MigrateRepoOptionsSchema>

export const MoveProjectColumnsOptionSchema = v.pipe(
  v.object({
    column_ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.description('Every column ID of the project, in the desired left-to-right order'),
    ),
  }),
  v.description("MoveProjectColumnsOption represents options for reordering a project's columns"),
)

export type MoveProjectColumnsOption = v.InferOutput<typeof MoveProjectColumnsOptionSchema>

export const MoveProjectIssueOptionSchema = v.pipe(
  v.object({
    column_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Target column to move the issue into'),
    ),
    sorting: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
        ),
      ),
    ),
  }),
  v.description('MoveProjectIssueOption represents options for moving an issue between columns'),
)

export type MoveProjectIssueOption = v.InferOutput<typeof MoveProjectIssueOptionSchema>

export const NewIssuePinsAllowedSchema = v.pipe(
  v.partial(v.object({ issues: v.boolean(), pull_requests: v.boolean() })),
  v.description(
    'NewIssuePinsAllowed represents an API response that says if new Issue Pins are allowed',
  ),
)

export type NewIssuePinsAllowed = v.InferOutput<typeof NewIssuePinsAllowedSchema>

export const NoteSchema = v.pipe(
  v.partial(
    v.object({
      commit: CommitSchema,
      message: v.pipe(v.string(), v.description('The content message of the git note')),
    }),
  ),
  v.description('Note contains information related to a git note'),
)

export type Note = v.InferOutput<typeof NoteSchema>

export const NotificationCountSchema = v.pipe(
  v.partial(
    v.object({
      new: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('New is the number of unread notifications'),
      ),
    }),
  ),
  v.description('NotificationCount number of unread notifications'),
)

export type NotificationCount = v.InferOutput<typeof NotificationCountSchema>

export const NotificationSubjectSchema = v.pipe(
  v.partial(
    v.object({
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('HTMLURL is the web URL for the notification subject'),
      ),
      latest_comment_html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('LatestCommentHTMLURL is the web URL for the latest comment'),
      ),
      latest_comment_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('LatestCommentURL is the API URL for the latest comment'),
      ),
      state: v.pipe(
        v.picklist(['open', 'closed', 'merged']),
        v.description('State indicates the current state of the notification subject'),
      ),
      title: v.pipe(v.string(), v.description('Title is the title of the notification subject')),
      type: v.pipe(
        v.picklist(['Issue', 'Pull', 'Commit', 'Repository']),
        v.description('Type indicates the type of the notification subject'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL is the API URL for the notification subject'),
      ),
    }),
  ),
  v.description('NotificationSubject contains the notification subject (Issue/Pull/Commit)'),
)

export type NotificationSubject = v.InferOutput<typeof NotificationSubjectSchema>

export const NotificationThreadSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID is the unique identifier for the notification thread'),
      ),
      pinned: v.pipe(v.boolean(), v.description('Pinned indicates if the notification is pinned')),
      repository: RepositorySchema,
      subject: NotificationSubjectSchema,
      unread: v.pipe(
        v.boolean(),
        v.description('Unread indicates if the notification has been read'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UpdatedAt is the time when the notification was last updated'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL is the API URL for this notification thread'),
      ),
    }),
  ),
  v.description('NotificationThread expose Notification on API'),
)

export type NotificationThread = v.InferOutput<typeof NotificationThreadSchema>

export const OAuth2ApplicationSchema = v.partial(
  v.object({
    client_id: v.pipe(v.string(), v.description('The client ID of the OAuth2 application')),
    client_secret: v.pipe(v.string(), v.description('The client secret of the OAuth2 application')),
    confidential_client: v.pipe(v.boolean(), v.description('Whether the client is confidential')),
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the application was created'),
    ),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unique identifier of the OAuth2 application'),
    ),
    name: v.pipe(v.string(), v.description('The name of the OAuth2 application')),
    redirect_uris: v.pipe(v.array(v.string()), v.description('The list of allowed redirect URIs')),
    skip_secondary_authorization: v.pipe(
      v.boolean(),
      v.description('Whether to skip secondary authorization'),
    ),
  }),
)

export type OAuth2Application = v.InferOutput<typeof OAuth2ApplicationSchema>

export const OrganizationPermissionsSchema = v.pipe(
  v.partial(
    v.object({
      can_create_repository: v.pipe(
        v.boolean(),
        v.description('Whether the user can create repositories in the organization'),
      ),
      can_read: v.pipe(v.boolean(), v.description('Whether the user can read the organization')),
      can_write: v.pipe(
        v.boolean(),
        v.description('Whether the user can write to the organization'),
      ),
      is_admin: v.pipe(
        v.boolean(),
        v.description('Whether the user is an admin of the organization'),
      ),
      is_owner: v.pipe(
        v.boolean(),
        v.description('Whether the user is an owner of the organization'),
      ),
    }),
  ),
  v.description('OrganizationPermissions list different users permissions on an organization'),
)

export type OrganizationPermissions = v.InferOutput<typeof OrganizationPermissionsSchema>

export const PRBranchInfoSchema = v.pipe(
  v.partial(
    v.object({
      label: v.pipe(v.string(), v.description('The display name of the branch')),
      ref: v.pipe(v.string(), v.description('The git reference of the branch')),
      repo: RepositorySchema,
      repo_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the repository'),
      ),
      sha: v.pipe(v.string(), v.description('The commit SHA of the branch head')),
    }),
  ),
  v.description('PRBranchInfo information about a branch'),
)

export type PRBranchInfo = v.InferOutput<typeof PRBranchInfoSchema>

export const PackageSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the package was created'),
      ),
      creator: UserSchema,
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The HTML URL to view the package'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the package'),
      ),
      name: v.pipe(v.string(), v.description('The name of the package')),
      owner: UserSchema,
      repository: RepositorySchema,
      type: v.pipe(v.string(), v.description('The type of the package (e.g., npm, maven, docker)')),
      version: v.pipe(v.string(), v.description('The version of the package')),
    }),
  ),
  v.description('Package represents a package'),
)

export type Package = v.InferOutput<typeof PackageSchema>

export const PackageFileSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the package file'),
      ),
      md5: v.pipe(v.string(), v.description('The MD5 hash of the package file')),
      name: v.pipe(v.string(), v.description('The name of the package file')),
      properties: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'The type specific properties locating the package file, e.g. the distribution and component of a Debian package',
        ),
      ),
      sha1: v.pipe(v.string(), v.description('The SHA1 hash of the package file')),
      sha256: v.pipe(v.string(), v.description('The SHA256 hash of the package file')),
      sha512: v.pipe(v.string(), v.description('The SHA512 hash of the package file')),
      size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The size of the package file in bytes'),
      ),
    }),
  ),
  v.description('PackageFile represents a package file'),
)

export type PackageFile = v.InferOutput<typeof PackageFileSchema>

export const ProjectColumnSchema = v.pipe(
  v.partial(
    v.object({
      color: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      creator: UserSchema,
      default: v.boolean(),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      project_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      sorting: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      title: v.string(),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('null only for legacy rows that carry no update timestamp'),
      ),
    }),
  ),
  v.description('ProjectColumn represents a project column (board)'),
)

export type ProjectColumn = v.InferOutput<typeof ProjectColumnSchema>

export const ProjectWorkflowSchema = v.pipe(
  v.partial(
    v.object({
      actions: ProjectWorkflowActionsSchema,
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      enabled: v.boolean(),
      event: v.pipe(
        v.string(),
        v.description(
          'one of item_added_to_project, item_removed_from_project, item_reopened, item_closed, item_column_changed,\ncode_changes_requested, code_review_approved, pull_request_merged',
        ),
      ),
      filters: ProjectWorkflowFiltersSchema,
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description('ProjectWorkflow represents a project workflow'),
)

export type ProjectWorkflow = v.InferOutput<typeof ProjectWorkflowSchema>

export const PublicKeySchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Created is the time when the key was added'),
      ),
      fingerprint: v.pipe(v.string(), v.description("Fingerprint is the key's fingerprint")),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID is the unique identifier for the public key'),
      ),
      key: v.pipe(v.string(), v.description('Key contains the actual SSH public key content')),
      key_type: v.pipe(v.string(), v.description('KeyType indicates the type of the SSH key')),
      last_used_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Updated is the time when the key was last used'),
      ),
      read_only: v.pipe(
        v.boolean(),
        v.description('ReadOnly indicates if the key has read-only access'),
      ),
      title: v.pipe(v.string(), v.description('Title is the human-readable name for the key')),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('URL is the API URL for this key')),
      user: UserSchema,
    }),
  ),
  v.description('PublicKey publickey is a user key to push code to repository'),
)

export type PublicKey = v.InferOutput<typeof PublicKeySchema>

export const PullRequestAutoMergeSchema = v.pipe(
  v.partial(
    v.object({
      commit_message: v.pipe(
        v.string(),
        v.description('The message of the resulting merge commit'),
      ),
      commit_title: v.pipe(v.string(), v.description('The title of the resulting merge commit')),
      enabled_by: UserSchema,
      merge_method: v.pipe(
        v.string(),
        v.description(
          'The merge method that will be used, eg: "merge", "rebase", "rebase-merge", "squash", "fast-forward-only"',
        ),
      ),
    }),
  ),
  v.description(
    'PullRequestAutoMerge represents a pull request scheduled to auto merge when all checks succeed',
  ),
)

export type PullRequestAutoMerge = v.InferOutput<typeof PullRequestAutoMergeSchema>

export const PullRequestSchema = v.pipe(
  v.partial(
    v.object({
      additions: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of lines added in the pull request'),
      ),
      allow_maintainer_edit: v.pipe(
        v.boolean(),
        v.description('Whether maintainers can edit the pull request'),
      ),
      assignee: UserSchema,
      assignees: v.pipe(
        v.array(UserSchema),
        v.description('The list of users assigned to the pull request'),
      ),
      auto_merge: PullRequestAutoMergeSchema,
      base: PRBranchInfoSchema,
      body: v.pipe(v.string(), v.description('The description body of the pull request')),
      changed_files: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of files changed in the pull request'),
      ),
      closed_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      comments: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of comments on the pull request'),
      ),
      content_version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The version of the pull request content for optimistic locking'),
      ),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      deletions: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of lines deleted in the pull request'),
      ),
      diff_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to download the diff patch'),
      ),
      draft: v.pipe(v.boolean(), v.description('Whether the pull request is a draft')),
      due_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      head: PRBranchInfoSchema,
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The HTML URL to view the pull request'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the pull request'),
      ),
      is_locked: v.pipe(
        v.boolean(),
        v.description('Whether the pull request conversation is locked'),
      ),
      labels: v.pipe(
        v.array(LabelSchema),
        v.description('The labels attached to the pull request'),
      ),
      merge_base: v.pipe(v.string(), v.description('The merge base commit SHA')),
      merge_commit_sha: v.pipe(v.string(), v.description('The SHA of the merge commit')),
      mergeable: v.pipe(v.boolean(), v.description('Whether the pull request can be merged')),
      merged: v.pipe(v.boolean(), v.description('Whether the pull request has been merged')),
      merged_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      merged_by: UserSchema,
      milestone: MilestoneSchema,
      number: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The pull request number'),
      ),
      patch_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to download the patch file'),
      ),
      pin_order: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The pin order for the pull request'),
      ),
      requested_reviewers: v.pipe(
        v.array(UserSchema),
        v.description('The users requested to review the pull request'),
      ),
      requested_reviewers_teams: v.pipe(
        v.array(TeamSchema),
        v.description('The teams requested to review the pull request'),
      ),
      review_comments: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'number of review comments made on the diff of a PR review (not including comments on commits or issues in a PR)',
        ),
      ),
      state: v.pipe(StateTypeSchema, v.description('The current state of the pull request')),
      title: v.pipe(v.string(), v.description('The title of the pull request')),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('The API URL of the pull request')),
      user: UserSchema,
    }),
  ),
  v.description('PullRequest represents a pull request'),
)

export type PullRequest = v.InferOutput<typeof PullRequestSchema>

export const PullReviewSchema = v.pipe(
  v.partial(
    v.object({
      body: v.string(),
      comments_count: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      commit_id: v.string(),
      dismissed: v.boolean(),
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('HTMLURL is the web URL for viewing the review'),
      ),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      official: v.boolean(),
      pull_request_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('HTMLPullURL is the web URL for the pull request'),
      ),
      stale: v.boolean(),
      state: ReviewStateTypeSchema,
      submitted_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      team: TeamSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user: UserSchema,
    }),
  ),
  v.description('PullReview represents a pull request review'),
)

export type PullReview = v.InferOutput<typeof PullReviewSchema>

export const PullReviewCommentSchema = v.pipe(
  v.partial(
    v.object({
      body: v.string(),
      commit_id: v.string(),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      diff_hunk: v.string(),
      html_url: v.pipe(v.string(), v.url()),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      original_commit_id: v.string(),
      original_position: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      path: v.string(),
      position: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(0n),
        v.maxValue(18446744073709551615n),
      ),
      pull_request_review_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pull_request_url: v.pipe(v.string(), v.url()),
      resolver: UserSchema,
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user: UserSchema,
    }),
  ),
  v.description('PullReviewComment represents a comment on a pull request review'),
)

export type PullReviewComment = v.InferOutput<typeof PullReviewCommentSchema>

export const PullReviewRequestOptionsSchema = v.pipe(
  v.partial(v.object({ reviewers: v.array(v.string()), team_reviewers: v.array(v.string()) })),
  v.description(
    'PullReviewRequestOptions are options to add or remove pull request review requests',
  ),
)

export type PullReviewRequestOptions = v.InferOutput<typeof PullReviewRequestOptionsSchema>

export const PushMirrorSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      interval: v.pipe(v.string(), v.description('The sync interval for automatic updates')),
      last_error: v.pipe(
        v.string(),
        v.description('The last error message encountered during sync'),
      ),
      last_update: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      remote_address: v.pipe(
        v.string(),
        v.description('The remote repository URL being mirrored to'),
      ),
      remote_name: v.pipe(
        v.string(),
        v.description('The name of the remote in the git configuration'),
      ),
      repo_name: v.pipe(v.string(), v.description('The name of the source repository')),
      sync_on_commit: v.pipe(v.boolean(), v.description('Whether to sync on every commit')),
    }),
  ),
  v.description('PushMirror represents information of a push mirror'),
)

export type PushMirror = v.InferOutput<typeof PushMirrorSchema>

export const ReactionSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(
        v.string(),
        v.description('The reaction content (e.g., emoji or reaction type)'),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the reaction was created'),
      ),
      user: UserSchema,
    }),
  ),
  v.description('Reaction contain one reaction'),
)

export type Reaction = v.InferOutput<typeof ReactionSchema>

export const ReferenceSchema = v.partial(
  v.object({
    object: GitObjectSchema,
    ref: v.pipe(v.string(), v.description('The name of the Git reference (e.g., refs/heads/main)')),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to access this Git reference')),
  }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const ReleaseSchema = v.pipe(
  v.partial(
    v.object({
      assets: v.pipe(v.array(AttachmentSchema), v.description('The files attached to the release')),
      author: UserSchema,
      body: v.pipe(v.string(), v.description('The release notes or description')),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      draft: v.pipe(v.boolean(), v.description('Whether the release is a draft')),
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The HTML URL to view the release'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the release'),
      ),
      name: v.pipe(v.string(), v.description('The display title of the release')),
      prerelease: v.pipe(v.boolean(), v.description('Whether the release is a prerelease')),
      published_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      tag_name: v.pipe(
        v.string(),
        v.description('The name of the git tag associated with the release'),
      ),
      tarball_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to download the tarball archive'),
      ),
      target_commitish: v.pipe(v.string(), v.description('The target commitish for the release')),
      upload_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL template for uploading release assets'),
      ),
      url: v.pipe(v.pipe(v.string(), v.url()), v.description('The API URL of the release')),
      zipball_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to download the zip archive'),
      ),
    }),
  ),
  v.description('Release represents a repository release'),
)

export type Release = v.InferOutput<typeof ReleaseSchema>

export const RenameBranchRepoOptionSchema = v.pipe(
  v.object({ name: v.pipe(v.string(), v.description('New branch name')) }),
  v.description('RenameBranchRepoOption options when renaming a branch in a repository'),
)

export type RenameBranchRepoOption = v.InferOutput<typeof RenameBranchRepoOptionSchema>

export const RenameOrgOptionSchema = v.pipe(
  v.object({
    new_name: v.pipe(
      v.string(),
      v.description('New username for this org. This name cannot be in use yet by any other user.'),
    ),
  }),
  v.description('RenameOrgOption options when renaming an organization'),
)

export type RenameOrgOption = v.InferOutput<typeof RenameOrgOptionSchema>

export const RenameUserOptionSchema = v.pipe(
  v.object({
    new_username: v.pipe(
      v.string(),
      v.description(
        'New username for this user. This name cannot be in use yet by any other user.',
      ),
    ),
  }),
  v.description('RenameUserOption options when renaming a user'),
)

export type RenameUserOption = v.InferOutput<typeof RenameUserOptionSchema>

export const RepoCollaboratorPermissionSchema = v.pipe(
  v.partial(
    v.object({
      permission: v.pipe(
        AccessLevelNameSchema,
        v.description('Permission level of the collaborator'),
      ),
      role_name: v.pipe(v.string(), v.description('RoleName is the name of the permission role')),
      user: UserSchema,
    }),
  ),
  v.description('RepoCollaboratorPermission to get repository permission for a collaborator'),
)

export type RepoCollaboratorPermission = v.InferOutput<typeof RepoCollaboratorPermissionSchema>

export const RepoTopicOptionsSchema = v.pipe(
  v.partial(
    v.object({ topics: v.pipe(v.array(v.string()), v.description('list of topic names')) }),
  ),
  v.description('RepoTopicOptions a collection of repo topic names'),
)

export type RepoTopicOptions = v.InferOutput<typeof RepoTopicOptionsSchema>

export const RunDetailsSchema = v.pipe(
  v.partial(
    v.object({
      html_url: v.pipe(v.string(), v.url()),
      run_url: v.pipe(v.string(), v.url()),
      workflow_run_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('RunDetails returns workflow_dispatch runid and url'),
)

export type RunDetails = v.InferOutput<typeof RunDetailsSchema>

export const SearchResultsSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(RepositorySchema),
        v.description('Data contains the repository search results'),
      ),
      ok: v.pipe(v.boolean(), v.description('OK indicates if the search was successful')),
    }),
  ),
  v.description('SearchResults results of a successful search'),
)

export type SearchResults = v.InferOutput<typeof SearchResultsSchema>

export const SecretSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      description: v.pipe(v.string(), v.description("the secret's description")),
      name: v.pipe(v.string(), v.description("the secret's name")),
    }),
  ),
  v.description('Secret represents a secret'),
)

export type Secret = v.InferOutput<typeof SecretSchema>

export const ServerVersionSchema = v.pipe(
  v.partial(
    v.object({
      version: v.pipe(v.string(), v.description('Version is the server version string')),
    }),
  ),
  v.description('ServerVersion wraps the version of the server'),
)

export type ServerVersion = v.InferOutput<typeof ServerVersionSchema>

export const StopWatchSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Created is the time when the stopwatch was started'),
      ),
      duration: v.pipe(v.string(), v.description('Duration is a human-readable duration string')),
      issue_index: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('IssueIndex is the index number of the associated issue'),
      ),
      issue_title: v.pipe(
        v.string(),
        v.description('IssueTitle is the title of the associated issue'),
      ),
      repo_name: v.pipe(v.string(), v.description('RepoName is the name of the repository')),
      repo_owner_name: v.pipe(
        v.string(),
        v.description('RepoOwnerName is the name of the repository owner'),
      ),
      seconds: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Seconds is the total elapsed time in seconds'),
      ),
    }),
  ),
  v.description('StopWatch represent a running stopwatch'),
)

export type StopWatch = v.InferOutput<typeof StopWatchSchema>

export const SubmitPullReviewOptionsSchema = v.pipe(
  v.partial(v.object({ body: v.string(), event: ReviewStateTypeSchema })),
  v.description('SubmitPullReviewOptions are options to submit a pending pull request review'),
)

export type SubmitPullReviewOptions = v.InferOutput<typeof SubmitPullReviewOptionsSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      commit: CommitMetaSchema,
      id: v.pipe(v.string(), v.description('The ID (SHA) of the tag')),
      message: v.pipe(v.string(), v.description('The message associated with the tag')),
      name: v.pipe(v.string(), v.description('The name of the tag')),
      tarball_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to download the tarball archive'),
      ),
      zipball_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to download the zipball archive'),
      ),
    }),
  ),
  v.description('Tag represents a repository tag'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagProtectionSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the tag protection was created'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the tag protection'),
      ),
      name_pattern: v.pipe(
        v.string(),
        v.description('The pattern to match tag names for protection'),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the tag protection was last updated'),
      ),
      whitelist_teams: v.pipe(
        v.array(v.string()),
        v.description('List of team names allowed to create/delete protected tags'),
      ),
      whitelist_usernames: v.pipe(
        v.array(v.string()),
        v.description('List of usernames allowed to create/delete protected tags'),
      ),
    }),
  ),
  v.description('TagProtection represents a tag protection'),
)

export type TagProtection = v.InferOutput<typeof TagProtectionSchema>

export const TimeStampSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.description('TimeStamp defines a timestamp'),
)

export type TimeStamp = v.InferOutput<typeof TimeStampSchema>

export const TrackedTimeSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID is the unique identifier for the tracked time entry'),
      ),
      issue: IssueSchema,
      issue_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('deprecated (only for backwards compatibility)'),
        v.metadata({ deprecated: true }),
      ),
      time: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time in seconds'),
      ),
      user_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('deprecated (only for backwards compatibility)'),
        v.metadata({ deprecated: true }),
      ),
      user_name: v.pipe(v.string(), v.description('username of the user')),
    }),
  ),
  v.description('TrackedTime worked time for an issue / pr'),
)

export type TrackedTime = v.InferOutput<typeof TrackedTimeSchema>

export const TimelineCommentSchema = v.pipe(
  v.partial(
    v.object({
      assignee: UserSchema,
      assignee_team: TeamSchema,
      body: v.pipe(v.string(), v.description('Body contains the timeline event content')),
      created_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      dependent_issue: IssueSchema,
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('HTMLURL is the web URL for viewing the comment'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID is the unique identifier for the timeline comment'),
      ),
      issue_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('IssueURL is the API URL for the issue'),
      ),
      label: LabelSchema,
      milestone: MilestoneSchema,
      new_ref: v.string(),
      new_title: v.string(),
      old_milestone: MilestoneSchema,
      old_project_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      old_ref: v.string(),
      old_title: v.string(),
      project_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      pull_request_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('PRURL is the API URL for the pull request (if applicable)'),
      ),
      ref_action: v.string(),
      ref_comment: CommentSchema,
      ref_commit_sha: v.pipe(v.string(), v.description('commit SHA where issue/PR was referenced')),
      ref_issue: IssueSchema,
      removed_assignee: v.pipe(
        v.boolean(),
        v.description('whether the assignees were removed or added'),
      ),
      resolve_doer: UserSchema,
      review_id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      tracked_time: TrackedTimeSchema,
      type: v.pipe(v.string(), v.description('Type indicates the type of timeline event')),
      updated_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      user: UserSchema,
    }),
  ),
  v.description(
    'TimelineComment represents a timeline comment (comment of any type) on a commit or issue',
  ),
)

export type TimelineComment = v.InferOutput<typeof TimelineCommentSchema>

export const TopicResponseSchema = v.pipe(
  v.partial(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the topic was created'),
      ),
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The unique identifier of the topic'),
      ),
      repo_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of repositories using this topic'),
      ),
      topic_name: v.pipe(v.string(), v.description('The name of the topic')),
      updated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the topic was last updated'),
      ),
    }),
  ),
  v.description('TopicResponse for returning topics'),
)

export type TopicResponse = v.InferOutput<typeof TopicResponseSchema>

export const TopicListResponseSchema = v.pipe(
  v.partial(v.object({ topics: v.array(TopicResponseSchema) })),
  v.description('TopicListResponse returns a list of TopicResponse'),
)

export type TopicListResponse = v.InferOutput<typeof TopicListResponseSchema>

export const TopicNameSchema = v.pipe(
  v.partial(
    v.object({ topics: v.pipe(v.array(v.string()), v.description('List of topic names')) }),
  ),
  v.description('TopicName a list of repo topic names'),
)

export type TopicName = v.InferOutput<typeof TopicNameSchema>

export const TransferRepoOptionSchema = v.pipe(
  v.object({
    new_owner: v.string(),
    team_ids: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.description(
          'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
        ),
      ),
    ),
  }),
  v.description("TransferRepoOption options when transfer a repository's ownership"),
)

export type TransferRepoOption = v.InferOutput<typeof TransferRepoOptionSchema>

export const UpdateBranchProtectionPrioriesSchema = v.pipe(
  v.partial(
    v.object({
      ids: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  v.description(
    'UpdateBranchProtectionPriories a list to update the branch protection rule priorities',
  ),
)

export type UpdateBranchProtectionPriories = v.InferOutput<
  typeof UpdateBranchProtectionPrioriesSchema
>

export const UpdateBranchRepoOptionSchema = v.pipe(
  v.object({
    force: v.optional(
      v.pipe(v.boolean(), v.description('Force update even if the change is not a fast-forward')),
    ),
    new_commit_id: v.pipe(
      v.string(),
      v.description('New commit SHA (or any ref) the branch should point to'),
    ),
    old_commit_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Expected old commit SHA of the branch; if provided it must match the current tip',
        ),
      ),
    ),
  }),
  v.description('UpdateBranchRepoOption options when updating a branch reference in a repository'),
)

export type UpdateBranchRepoOption = v.InferOutput<typeof UpdateBranchRepoOptionSchema>

export const UpdateFileOptionsSchema = v.pipe(
  v.object({
    author: v.optional(IdentitySchema),
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
      ),
    ),
    committer: v.optional(IdentitySchema),
    content: v.pipe(v.string(), v.description('content must be base64 encoded')),
    dates: v.optional(CommitDateOptionsSchema),
    force_push: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
      ),
    ),
    from_path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
      ),
    ),
    new_branch: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
      ),
    ),
    sha: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
        ),
      ),
    ),
    signoff: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
        ),
      ),
    ),
  }),
  v.description(
    'UpdateFileOptions options for updating or creating a file\nNote: `author` and `committer` are optional (if only one is given, it will be used for the other, otherwise the authenticated user will be used)',
  ),
)

export type UpdateFileOptions = v.InferOutput<typeof UpdateFileOptionsSchema>

export const UpdatePullReviewOptionsSchema = v.pipe(
  v.object({ body: v.string() }),
  v.description(
    'UpdatePullReviewOptions are options to update the body of a submitted pull request review',
  ),
)

export type UpdatePullReviewOptions = v.InferOutput<typeof UpdatePullReviewOptionsSchema>

export const UpdateRepoAvatarOptionSchema = v.pipe(
  v.partial(v.object({ image: v.pipe(v.string(), v.description('image must be base64 encoded')) })),
  v.description('UpdateRepoAvatarUserOption options when updating the repo avatar'),
)

export type UpdateRepoAvatarOption = v.InferOutput<typeof UpdateRepoAvatarOptionSchema>

export const UpdateUserAvatarOptionSchema = v.pipe(
  v.partial(v.object({ image: v.pipe(v.string(), v.description('image must be base64 encoded')) })),
  v.description('UpdateUserAvatarUserOption options when updating the user avatar'),
)

export type UpdateUserAvatarOption = v.InferOutput<typeof UpdateUserAvatarOptionSchema>

export const UpdateVariableOptionSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the variable to update')),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "New name for the variable. If the field is empty, the variable name won't be updated.",
        ),
      ),
    ),
    value: v.pipe(v.string(), v.description('Value of the variable to update')),
  }),
  v.description('UpdateVariableOption the option when updating variable'),
)

export type UpdateVariableOption = v.InferOutput<typeof UpdateVariableOptionSchema>

export const UserBadgeOptionSchema = v.pipe(
  v.partial(
    v.object({
      badge_slugs: v.pipe(v.array(v.string()), v.metadata({ examples: [['badge1', 'badge2']] })),
    }),
  ),
  v.description('UserBadgeOption options for link between users and badges'),
)

export type UserBadgeOption = v.InferOutput<typeof UserBadgeOptionSchema>

export const UserHeatmapDataSchema = v.pipe(
  v.partial(
    v.object({
      contributions: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      timestamp: TimeStampSchema,
    }),
  ),
  v.description('UserHeatmapData represents the data needed to create a heatmap'),
)

export type UserHeatmapData = v.InferOutput<typeof UserHeatmapDataSchema>

export const UserSettingsSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      diff_view_style: v.string(),
      full_name: v.string(),
      hide_activity: v.boolean(),
      hide_email: v.pipe(v.boolean(), v.description('Privacy')),
      language: v.string(),
      location: v.string(),
      theme: v.string(),
      website: v.string(),
    }),
  ),
  v.description('UserSettings represents user settings'),
)

export type UserSettings = v.InferOutput<typeof UserSettingsSchema>

export const UserSettingsOptionsSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      diff_view_style: v.string(),
      full_name: v.string(),
      hide_activity: v.boolean(),
      hide_email: v.pipe(v.boolean(), v.description('Privacy')),
      language: v.string(),
      location: v.string(),
      theme: v.string(),
      website: v.string(),
    }),
  ),
  v.description('UserSettingsOptions represents options to change user settings'),
)

export type UserSettingsOptions = v.InferOutput<typeof UserSettingsOptionsSchema>

export const WatchInfoSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the watch status was created'),
      ),
      ignored: v.pipe(
        v.boolean(),
        v.description('Whether notifications for the repository are ignored'),
      ),
      reason: v.pipe(v.any(), v.description('The reason for the current watch status')),
      repository_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL of the repository being watched'),
      ),
      subscribed: v.pipe(
        v.boolean(),
        v.description('Whether the repository is being watched for notifications'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL for managing the watch status'),
      ),
    }),
  ),
  v.description('WatchInfo represents an API watch status of one repository'),
)

export type WatchInfo = v.InferOutput<typeof WatchInfoSchema>

export const WikiCommitSchema = v.pipe(
  v.partial(
    v.object({
      author: CommitUserSchema,
      commiter: CommitUserSchema,
      message: v.pipe(v.string(), v.description('The commit message')),
      sha: v.pipe(v.string(), v.description('The commit SHA hash')),
    }),
  ),
  v.description('WikiCommit page commit/revision'),
)

export type WikiCommit = v.InferOutput<typeof WikiCommitSchema>

export const WikiCommitListSchema = v.pipe(
  v.partial(
    v.object({
      commits: v.pipe(v.array(WikiCommitSchema), v.description('The list of wiki commits')),
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total count of commits'),
      ),
    }),
  ),
  v.description('WikiCommitList commit/revision list'),
)

export type WikiCommitList = v.InferOutput<typeof WikiCommitListSchema>

export const WikiPageSchema = v.pipe(
  v.partial(
    v.object({
      commit_count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of commits that modified this page'),
      ),
      content_base64: v.pipe(v.string(), v.description('Page content, base64 encoded')),
      footer: v.pipe(v.string(), v.description('The footer content for the wiki page')),
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The HTML URL to view the wiki page'),
      ),
      last_commit: WikiCommitSchema,
      sidebar: v.pipe(v.string(), v.description('The sidebar content for the wiki page')),
      sub_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The sub URL path for the wiki page'),
      ),
      title: v.pipe(v.string(), v.description('The title of the wiki page')),
    }),
  ),
  v.description('WikiPage a wiki page'),
)

export type WikiPage = v.InferOutput<typeof WikiPageSchema>

export const WikiPageMetaDataSchema = v.pipe(
  v.partial(
    v.object({
      html_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The HTML URL to view the wiki page'),
      ),
      last_commit: WikiCommitSchema,
      sub_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The sub URL path for the wiki page'),
      ),
      title: v.pipe(v.string(), v.description('The title of the wiki page')),
    }),
  ),
  v.description('WikiPageMetaData wiki page meta information'),
)

export type WikiPageMetaData = v.InferOutput<typeof WikiPageMetaDataSchema>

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
  content: { 'application/json': { schema: v.array(AccessTokenSchema) } },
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
  content: { 'application/json': { schema: v.array(ActivitySchema) } },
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
  content: { 'application/json': { schema: v.array(AttachmentSchema) } },
  description: 'AttachmentList',
}
export const BadgeListResponse = {
  content: { 'application/json': { schema: v.array(BadgeSchema) } },
  description: 'BadgeList',
}
export const BranchResponse = {
  content: { 'application/json': { schema: BranchSchema } },
  description: 'Branch',
}
export const BranchListResponse = {
  content: { 'application/json': { schema: v.array(BranchSchema) } },
  description: 'BranchList',
}
export const BranchProtectionResponse = {
  content: { 'application/json': { schema: BranchProtectionSchema } },
  description: 'BranchProtection',
}
export const BranchProtectionListResponse = {
  content: { 'application/json': { schema: v.array(BranchProtectionSchema) } },
  description: 'BranchProtectionList',
}
export const ChangedFileListResponse = {
  content: { 'application/json': { schema: v.array(ChangedFileSchema) } },
  description: 'ChangedFileList',
  headers: {
    'X-HasMore': { description: 'True if there is another page', schema: v.boolean() },
    'X-Page': {
      description: 'The current page',
      schema: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    },
    'X-PageCount': {
      description: 'Total number of pages',
      schema: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    },
    'X-PerPage': {
      description: 'Files per page',
      schema: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    },
    'X-Total-Count': {
      description: 'Total file count',
      schema: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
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
  content: { 'application/json': { schema: v.array(CommentSchema) } },
  description: 'CommentList',
}
export const CommitResponse = {
  content: { 'application/json': { schema: CommitSchema } },
  description: 'Commit',
}
export const CommitListResponse = {
  content: { 'application/json': { schema: v.array(CommitSchema) } },
  description: 'CommitList',
  headers: {
    'X-HasMore': { description: 'True if there is another page', schema: v.boolean() },
    'X-Page': {
      description: 'The current page',
      schema: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    },
    'X-PageCount': {
      description: 'Total number of pages',
      schema: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    },
    'X-PerPage': {
      description: 'Commits per page',
      schema: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    },
    'X-Total-Count': {
      description: 'Total commit count',
      schema: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    },
  },
}
export const CommitStatusResponse = {
  content: { 'application/json': { schema: CommitStatusSchema } },
  description: 'CommitStatus',
}
export const CommitStatusListResponse = {
  content: { 'application/json': { schema: v.array(CommitStatusSchema) } },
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
  content: { 'application/json': { schema: v.array(ContentsResponseSchema) } },
  description: 'ContentsListResponse',
}
export const ContentsResponseResponse = {
  content: { 'application/json': { schema: ContentsResponseSchema } },
  description: 'ContentsResponse',
}
export const CronListResponse = {
  content: { 'application/json': { schema: v.array(CronSchema) } },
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
  content: { 'application/json': { schema: v.array(DeployKeySchema) } },
  description: 'DeployKeyList',
}
export const EmailListResponse = {
  content: { 'application/json': { schema: v.array(EmailSchema) } },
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
  content: { 'application/json': { schema: v.array(GPGKeySchema) } },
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
  content: { 'application/json': { schema: v.array(GitHookSchema) } },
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
  content: { 'application/json': { schema: v.array(v.string()) } },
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
  content: { 'application/json': { schema: v.array(HookDeliverySchema) } },
  description: 'HookDeliveryList',
}
export const HookListResponse = {
  content: { 'application/json': { schema: v.array(HookSchema) } },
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
  content: { 'application/json': { schema: v.array(IssueSchema) } },
  description: 'IssueList',
}
export const IssueTemplatesResponse = {
  content: { 'application/json': { schema: v.array(IssueTemplateSchema) } },
  description: 'IssueTemplates',
}
export const LabelResponse = {
  content: { 'application/json': { schema: LabelSchema } },
  description: 'Label',
}
export const LabelListResponse = {
  content: { 'application/json': { schema: v.array(LabelSchema) } },
  description: 'LabelList',
}
export const LabelTemplateInfoResponse = {
  content: { 'application/json': { schema: v.array(LabelTemplateSchema) } },
  description: 'LabelTemplateInfo',
}
export const LabelTemplateListResponse = {
  content: { 'application/json': { schema: v.array(v.string()) } },
  description: 'LabelTemplateList',
}
export const LanguageStatisticsResponse = {
  content: {
    'application/json': {
      schema: v.record(
        v.string(),
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
  content: { 'application/json': { schema: v.array(LicensesTemplateListEntrySchema) } },
  description: 'LicenseTemplateList',
}
export const LicensesListResponse = {
  content: { 'application/json': { schema: v.array(v.string()) } },
  description: 'LicensesList',
}
export const MarkdownRenderResponse = {
  content: { 'application/json': { schema: v.string() } },
  description: 'MarkdownRender is a rendered markdown document',
}
export const MarkupRenderResponse = {
  content: { 'application/json': { schema: v.string() } },
  description: 'MarkupRender is a rendered markup document',
}
export const MergeQueueEntryResponse = {
  content: { 'application/json': { schema: MergeQueueEntrySchema } },
  description: 'MergeQueueEntry',
}
export const MergeQueueEntryListResponse = {
  content: { 'application/json': { schema: v.array(MergeQueueEntrySchema) } },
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
  content: { 'application/json': { schema: v.array(MilestoneSchema) } },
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
  content: { 'application/json': { schema: v.array(NotificationThreadSchema) } },
  description: 'NotificationThreadList',
}
export const OAuth2ApplicationResponse = {
  content: { 'application/json': { schema: OAuth2ApplicationSchema } },
  description: 'OAuth2Application',
}
export const OAuth2ApplicationListResponse = {
  content: { 'application/json': { schema: v.array(OAuth2ApplicationSchema) } },
  description: 'OAuth2ApplicationList represents a list of OAuth2 applications.',
}
export const OrganizationResponse = {
  content: { 'application/json': { schema: OrganizationSchema } },
  description: 'Organization',
}
export const OrganizationListResponse = {
  content: { 'application/json': { schema: v.array(OrganizationSchema) } },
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
  content: { 'application/json': { schema: v.array(PackageFileSchema) } },
  description: 'PackageFileList',
}
export const PackageListResponse = {
  content: { 'application/json': { schema: v.array(PackageSchema) } },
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
  content: { 'application/json': { schema: v.array(ProjectColumnSchema) } },
  description: 'ProjectColumnList',
}
export const ProjectListResponse = {
  content: { 'application/json': { schema: v.array(ProjectSchema) } },
  description: 'ProjectList',
}
export const ProjectWorkflowResponse = {
  content: { 'application/json': { schema: ProjectWorkflowSchema } },
  description: 'ProjectWorkflow',
}
export const ProjectWorkflowListResponse = {
  content: { 'application/json': { schema: v.array(ProjectWorkflowSchema) } },
  description: 'ProjectWorkflowList',
}
export const PublicKeyResponse = {
  content: { 'application/json': { schema: PublicKeySchema } },
  description: 'PublicKey',
}
export const PublicKeyListResponse = {
  content: { 'application/json': { schema: v.array(PublicKeySchema) } },
  description: 'PublicKeyList',
}
export const PullRequestResponse = {
  content: { 'application/json': { schema: PullRequestSchema } },
  description: 'PullRequest',
}
export const PullRequestListResponse = {
  content: { 'application/json': { schema: v.array(PullRequestSchema) } },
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
  content: { 'application/json': { schema: v.array(PullReviewCommentSchema) } },
  description: 'PullCommentList',
}
export const PullReviewListResponse = {
  content: { 'application/json': { schema: v.array(PullReviewSchema) } },
  description: 'PullReviewList',
}
export const PushMirrorResponse = {
  content: { 'application/json': { schema: PushMirrorSchema } },
  description: 'PushMirror',
}
export const PushMirrorListResponse = {
  content: { 'application/json': { schema: v.array(PushMirrorSchema) } },
  description: 'PushMirrorList',
}
export const ReactionResponse = {
  content: { 'application/json': { schema: ReactionSchema } },
  description: 'Reaction',
}
export const ReactionListResponse = {
  content: { 'application/json': { schema: v.array(ReactionSchema) } },
  description: 'ReactionList',
}
export const ReferenceListResponse = {
  content: { 'application/json': { schema: v.array(ReferenceSchema) } },
  description: 'ReferenceList',
}
export const RegistrationTokenResponse = {
  description: 'RegistrationToken is response related to registration token',
  headers: { token: { schema: v.string() } },
}
export const ReleaseResponse = {
  content: { 'application/json': { schema: ReleaseSchema } },
  description: 'Release',
}
export const ReleaseListResponse = {
  content: { 'application/json': { schema: v.array(ReleaseSchema) } },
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
  content: { 'application/json': { schema: v.array(RepositorySchema) } },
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
  content: { 'application/json': { schema: v.array(SecretSchema) } },
  description: 'SecretList',
}
export const ServerVersionResponse = {
  content: { 'application/json': { schema: ServerVersionSchema } },
  description: 'ServerVersion',
}
export const StopWatchListResponse = {
  content: { 'application/json': { schema: v.array(StopWatchSchema) } },
  description: 'StopWatchList',
}
export const TagResponse = {
  content: { 'application/json': { schema: TagSchema } },
  description: 'Tag',
}
export const TagListResponse = {
  content: { 'application/json': { schema: v.array(TagSchema) } },
  description: 'TagList',
}
export const TagProtectionResponse = {
  content: { 'application/json': { schema: TagProtectionSchema } },
  description: 'TagProtection',
}
export const TagProtectionListResponse = {
  content: { 'application/json': { schema: v.array(TagProtectionSchema) } },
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
  content: { 'application/json': { schema: v.array(TeamSchema) } },
  description: 'TeamList',
}
export const TimelineListResponse = {
  content: { 'application/json': { schema: v.array(TimelineCommentSchema) } },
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
  content: { 'application/json': { schema: v.array(TrackedTimeSchema) } },
  description: 'TrackedTimeList',
}
export const UserResponse = {
  content: { 'application/json': { schema: UserSchema } },
  description: 'User',
}
export const UserHeatmapDataResponse = {
  content: { 'application/json': { schema: v.array(UserHeatmapDataSchema) } },
  description: 'UserHeatmapData',
}
export const UserListResponse = {
  content: { 'application/json': { schema: v.array(UserSchema) } },
  description: 'UserList',
}
export const UserSettingsResponse = {
  content: { 'application/json': { schema: UserSettingsSchema } },
  description: 'UserSettings',
}
export const VariableListResponse = {
  content: { 'application/json': { schema: v.array(ActionVariableSchema) } },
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
  content: { 'application/json': { schema: v.array(WikiPageMetaDataSchema) } },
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
  content: { 'application/json': { schema: v.string() } },
  description: 'APIString is a string response',
}

export const getAdminActionsJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
      order: v.string(),
    }),
  ),
  response: ActionWorkflowJobsResponseSchema,
})

export const getAdminActionsRunnersHandler = defineHandler({
  query: v.partial(
    v.object({
      disabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ActionRunnersResponseSchema,
})

export const postAdminActionsRunnersRegistrationTokenHandler = defineHandler({})

export const getAdminActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ runner_id: v.string() }),
  response: ActionRunnerSchema,
})

export const deleteAdminActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ runner_id: v.string() }),
})

export const patchAdminActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ runner_id: v.string() }),
  json: EditActionRunnerOptionSchema,
  response: ActionRunnerSchema,
})

export const getAdminActionsRunsHandler = defineHandler({
  query: v.partial(
    v.object({
      event: v.string(),
      branch: v.string(),
      status: v.string(),
      actor: v.string(),
      head_sha: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ActionWorkflowRunsResponseSchema,
})

export const getAdminActionsVariablesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ActionVariableSchema),
})

export const getAdminActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ variablename: v.string() }),
  response: ActionVariableSchema,
})

export const putAdminActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ variablename: v.string() }),
  json: UpdateVariableOptionSchema,
})

export const postAdminActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ variablename: v.string() }),
  json: CreateVariableOptionSchema,
})

export const deleteAdminActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ variablename: v.string() }),
})

export const getAdminCronHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(CronSchema),
})

export const postAdminCronTaskHandler = defineHandler({ param: v.object({ task: v.string() }) })

export const getAdminEmailsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(EmailSchema),
})

export const getAdminEmailsSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      q: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(EmailSchema),
})

export const getAdminHooksHandler = defineHandler({
  query: v.object({
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    type: v.optional(v.picklist(['system', 'default', 'all']), 'system'),
  }),
  response: v.array(HookSchema),
})

export const postAdminHooksHandler = defineHandler({
  json: CreateHookOptionSchema,
  response: HookSchema,
})

export const getAdminHooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: HookSchema,
})

export const deleteAdminHooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchAdminHooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditHookOptionSchema,
  response: HookSchema,
})

export const getAdminOrgsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(OrganizationSchema),
})

export const getAdminPackagesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist([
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
      q: v.string(),
    }),
  ),
  response: v.array(PackageSchema),
})

export const getAdminUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      source_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      login_name: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
      order: v.string(),
      q: v.string(),
      visibility: v.string(),
      is_active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_admin: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_restricted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_2fa_enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_prohibit_login: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const postAdminUsersHandler = defineHandler({
  json: CreateUserOptionSchema,
  response: UserSchema,
})

export const deleteAdminUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      purge: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const patchAdminUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: EditUserOptionSchema,
  response: UserSchema,
})

export const getAdminUsersUsernameBadgesHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: v.array(BadgeSchema),
})

export const postAdminUsersUsernameBadgesHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: UserBadgeOptionSchema,
})

export const deleteAdminUsersUsernameBadgesHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: UserBadgeOptionSchema,
})

export const postAdminUsersUsernameKeysHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: CreateKeyOptionSchema,
  response: PublicKeySchema,
})

export const deleteAdminUsersUsernameKeysIdHandler = defineHandler({
  param: v.object({
    username: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postAdminUsersUsernameOrgsHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: CreateOrgOptionSchema,
  response: OrganizationSchema,
})

export const postAdminUsersUsernameRenameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: RenameUserOptionSchema,
})

export const postAdminUsersUsernameReposHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: CreateRepoOptionSchema,
  response: RepositorySchema,
})

export const getGitignoreTemplatesHandler = defineHandler({ response: v.array(v.string()) })

export const getGitignoreTemplatesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: GitignoreTemplateInfoSchema,
})

export const getLabelTemplatesHandler = defineHandler({ response: v.array(v.string()) })

export const getLabelTemplatesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.array(LabelTemplateSchema),
})

export const getLicensesHandler = defineHandler({
  response: v.array(LicensesTemplateListEntrySchema),
})

export const getLicensesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: LicenseTemplateInfoSchema,
})

export const postMarkdownHandler = defineHandler({
  json: MarkdownOptionSchema,
  response: v.string(),
})

export const postMarkdownRawHandler = defineHandler({ response: v.string() })

export const postMarkupHandler = defineHandler({ json: MarkupOptionSchema, response: v.string() })

export const getNotificationsHandler = defineHandler({
  query: v.partial(
    v.object({
      all: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'status-types': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'subject-type': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['issue', 'pull', 'commit', 'repository'])),
      ),
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(NotificationThreadSchema),
})

export const putNotificationsHandler = defineHandler({
  query: v.partial(
    v.object({
      last_read_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      all: v.string(),
      'status-types': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'to-status': v.string(),
    }),
  ),
  response: v.array(NotificationThreadSchema),
})

export const getNotificationsNewHandler = defineHandler({ response: NotificationCountSchema })

export const getNotificationsThreadsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: NotificationThreadSchema,
})

export const patchNotificationsThreadsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ 'to-status': v.optional(v.string(), 'read') }),
  response: NotificationThreadSchema,
})

export const postOrgOrgReposHandler = defineHandler({
  param: v.object({ org: v.string() }),
  json: CreateRepoOptionSchema,
  response: RepositorySchema,
})

export const getOrgsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(OrganizationSchema),
})

export const postOrgsHandler = defineHandler({
  json: CreateOrgOptionSchema,
  response: OrganizationSchema,
})

export const getOrgsOrgHandler = defineHandler({
  param: v.object({ org: v.string() }),
  response: OrganizationSchema,
})

export const deleteOrgsOrgHandler = defineHandler({ param: v.object({ org: v.string() }) })

export const patchOrgsOrgHandler = defineHandler({
  param: v.object({ org: v.string() }),
  json: EditOrgOptionSchema,
  response: OrganizationSchema,
})

export const getOrgsOrgActionsJobsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      status: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ActionWorkflowJobsResponseSchema,
})

export const getOrgsOrgActionsRunnersHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      disabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ActionRunnersResponseSchema,
})

export const postOrgsOrgActionsRunnersRegistrationTokenHandler = defineHandler({
  param: v.object({ org: v.string() }),
})

export const getOrgsOrgActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ org: v.string(), runner_id: v.string() }),
  response: ActionRunnerSchema,
})

export const deleteOrgsOrgActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ org: v.string(), runner_id: v.string() }),
})

export const patchOrgsOrgActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ org: v.string(), runner_id: v.string() }),
  json: EditActionRunnerOptionSchema,
  response: ActionRunnerSchema,
})

export const getOrgsOrgActionsRunsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      event: v.string(),
      branch: v.string(),
      status: v.string(),
      actor: v.string(),
      head_sha: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ActionWorkflowRunsResponseSchema,
})

export const getOrgsOrgActionsSecretsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(SecretSchema),
})

export const putOrgsOrgActionsSecretsSecretnameHandler = defineHandler({
  param: v.object({ org: v.string(), secretname: v.string() }),
  json: CreateOrUpdateSecretOptionSchema,
})

export const deleteOrgsOrgActionsSecretsSecretnameHandler = defineHandler({
  param: v.object({ org: v.string(), secretname: v.string() }),
})

export const getOrgsOrgActionsVariablesHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ActionVariableSchema),
})

export const getOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ org: v.string(), variablename: v.string() }),
  response: ActionVariableSchema,
})

export const putOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ org: v.string(), variablename: v.string() }),
  json: UpdateVariableOptionSchema,
})

export const postOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ org: v.string(), variablename: v.string() }),
  json: CreateVariableOptionSchema,
})

export const deleteOrgsOrgActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ org: v.string(), variablename: v.string() }),
  response: ActionVariableSchema,
})

export const getOrgsOrgActivitiesFeedsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ActivitySchema),
})

export const postOrgsOrgAvatarHandler = defineHandler({
  param: v.object({ org: v.string() }),
  json: UpdateUserAvatarOptionSchema,
})

export const deleteOrgsOrgAvatarHandler = defineHandler({ param: v.object({ org: v.string() }) })

export const getOrgsOrgBlocksHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getOrgsOrgBlocksUsernameHandler = defineHandler({
  param: v.object({ org: v.string(), username: v.string() }),
})

export const putOrgsOrgBlocksUsernameHandler = defineHandler({
  param: v.object({ org: v.string(), username: v.string() }),
  query: v.partial(v.object({ note: v.string() })),
})

export const deleteOrgsOrgBlocksUsernameHandler = defineHandler({
  param: v.object({ org: v.string(), username: v.string() }),
})

export const getOrgsOrgHooksHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(HookSchema),
})

export const postOrgsOrgHooksHandler = defineHandler({
  param: v.object({ org: v.string() }),
  json: CreateHookOptionSchema,
  response: HookSchema,
})

export const getOrgsOrgHooksIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: HookSchema,
})

export const deleteOrgsOrgHooksIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchOrgsOrgHooksIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditHookOptionSchema,
  response: HookSchema,
})

export const getOrgsOrgLabelsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(LabelSchema),
})

export const postOrgsOrgLabelsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  json: CreateLabelOptionSchema,
  response: LabelSchema,
})

export const getOrgsOrgLabelsIdHandler = defineHandler({
  param: v.object({ org: v.string(), id: v.string() }),
  response: LabelSchema,
})

export const deleteOrgsOrgLabelsIdHandler = defineHandler({
  param: v.object({ org: v.string(), id: v.string() }),
})

export const patchOrgsOrgLabelsIdHandler = defineHandler({
  param: v.object({ org: v.string(), id: v.string() }),
  json: EditLabelOptionSchema,
  response: LabelSchema,
})

export const getOrgsOrgMembersHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getOrgsOrgMembersUsernameHandler = defineHandler({
  param: v.object({ org: v.string(), username: v.string() }),
})

export const deleteOrgsOrgMembersUsernameHandler = defineHandler({
  param: v.object({ org: v.string(), username: v.string() }),
})

export const getOrgsOrgProjectsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.object({
    state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.array(ProjectSchema),
})

export const postOrgsOrgProjectsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  json: CreateProjectOptionSchema,
  response: ProjectSchema,
})

export const getOrgsOrgProjectsIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectSchema,
})

export const deleteOrgsOrgProjectsIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchOrgsOrgProjectsIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditProjectOptionSchema,
  response: ProjectSchema,
})

export const getOrgsOrgProjectsIdColumnsHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ProjectColumnSchema),
})

export const postOrgsOrgProjectsIdColumnsHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postOrgsOrgProjectsIdColumnsMoveHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: MoveProjectColumnsOptionSchema,
})

export const getOrgsOrgProjectsIdColumnsColumnIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectColumnSchema,
})

export const deleteOrgsOrgProjectsIdColumnsColumnIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchOrgsOrgProjectsIdColumnsColumnIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postOrgsOrgProjectsIdColumnsColumnIdDefaultHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getOrgsOrgProjectsIdColumnsColumnIdIssuesHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(IssueSchema),
})

export const postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issue_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issue_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postOrgsOrgProjectsIdIssuesIssueIdMoveHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issue_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: MoveProjectIssueOptionSchema,
})

export const getOrgsOrgProjectsIdWorkflowsHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ProjectWorkflowSchema),
})

export const postOrgsOrgProjectsIdWorkflowsHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getOrgsOrgProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    workflow_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectWorkflowSchema,
})

export const deleteOrgsOrgProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    workflow_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchOrgsOrgProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    org: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    workflow_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getOrgsOrgPublicMembersHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getOrgsOrgPublicMembersUsernameHandler = defineHandler({
  param: v.object({ org: v.string(), username: v.string() }),
})

export const putOrgsOrgPublicMembersUsernameHandler = defineHandler({
  param: v.object({ org: v.string(), username: v.string() }),
})

export const deleteOrgsOrgPublicMembersUsernameHandler = defineHandler({
  param: v.object({ org: v.string(), username: v.string() }),
})

export const postOrgsOrgRenameHandler = defineHandler({
  param: v.object({ org: v.string() }),
  json: RenameOrgOptionSchema,
})

export const getOrgsOrgReposHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RepositorySchema),
})

export const postOrgsOrgReposHandler = defineHandler({
  param: v.object({ org: v.string() }),
  json: CreateRepoOptionSchema,
  response: RepositorySchema,
})

export const deleteOrgsOrgReposHandler = defineHandler({ param: v.object({ org: v.string() }) })

export const getOrgsOrgTeamsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TeamSchema),
})

export const postOrgsOrgTeamsHandler = defineHandler({
  param: v.object({ org: v.string() }),
  json: CreateTeamOptionSchema,
  response: TeamSchema,
})

export const getOrgsOrgTeamsSearchHandler = defineHandler({
  param: v.object({ org: v.string() }),
  query: v.partial(
    v.object({
      q: v.string(),
      include_desc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(TeamSchema), ok: v.boolean() })),
})

export const getPackagesOwnerHandler = defineHandler({
  param: v.object({ owner: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      type: v.picklist([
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
      q: v.string(),
    }),
  ),
  response: v.array(PackageSchema),
})

export const getPackagesOwnerTypeNameHandler = defineHandler({
  param: v.object({ owner: v.string(), type: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(PackageSchema),
})

export const deletePackagesOwnerTypeNameHandler = defineHandler({
  param: v.object({ owner: v.string(), type: v.string(), name: v.string() }),
})

export const getPackagesOwnerTypeNameLatestHandler = defineHandler({
  param: v.object({ owner: v.string(), type: v.string(), name: v.string() }),
  response: PackageSchema,
})

export const postPackagesOwnerTypeNameLinkRepoNameHandler = defineHandler({
  param: v.object({ owner: v.string(), type: v.string(), name: v.string(), repo_name: v.string() }),
})

export const postPackagesOwnerTypeNameUnlinkHandler = defineHandler({
  param: v.object({ owner: v.string(), type: v.string(), name: v.string() }),
})

export const getPackagesOwnerTypeNameVersionHandler = defineHandler({
  param: v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }),
  response: PackageSchema,
})

export const deletePackagesOwnerTypeNameVersionHandler = defineHandler({
  param: v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }),
})

export const getPackagesOwnerTypeNameVersionFilesHandler = defineHandler({
  param: v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }),
  response: v.array(PackageFileSchema),
})

export const getReposIssuesSearchHandler = defineHandler({
  query: v.object({
    state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
    labels: v.optional(v.string()),
    milestones: v.optional(v.string()),
    q: v.optional(v.string()),
    type: v.optional(v.picklist(['issues', 'pulls'])),
    since: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    assigned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    created: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    mentioned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    review_requested: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    reviewed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    owner: v.optional(v.string()),
    created_by: v.optional(v.string()),
    team: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
  }),
  response: v.array(IssueSchema),
})

export const postReposMigrateHandler = defineHandler({
  json: MigrateRepoOptionsSchema,
  response: RepositorySchema,
})

export const getReposSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      q: v.string(),
      topic: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeDesc: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      uid: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      priority_owner_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      team_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      starredBy: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      private: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      is_private: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      template: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      archived: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      mode: v.string(),
      exclusive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      sort: v.string(),
      order: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: SearchResultsSchema,
})

export const getReposOwnerRepoHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: RepositorySchema,
})

export const deleteReposOwnerRepoHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const patchReposOwnerRepoHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: EditRepoOptionSchema,
  response: RepositorySchema,
})

export const getReposOwnerRepoActionsArtifactsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(v.object({ name: v.string() })),
  response: ActionArtifactsResponseSchema,
})

export const getReposOwnerRepoActionsArtifactsArtifactIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() }),
  response: ActionArtifactSchema,
})

export const deleteReposOwnerRepoActionsArtifactsArtifactIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() }),
})

export const getReposOwnerRepoActionsArtifactsArtifactIdZipHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() }),
})

export const getReposOwnerRepoActionsJobsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      status: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
      order: v.string(),
    }),
  ),
  response: ActionWorkflowJobsResponseSchema,
})

export const getReposOwnerRepoActionsJobsJobIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), job_id: v.string() }),
  response: ActionWorkflowJobSchema,
})

export const getReposOwnerRepoActionsJobsJobIdLogsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    job_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getReposOwnerRepoActionsRunnersHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      disabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ActionRunnersResponseSchema,
})

export const postReposOwnerRepoActionsRunnersRegistrationTokenHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const getReposOwnerRepoActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() }),
  response: ActionRunnerSchema,
})

export const deleteReposOwnerRepoActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() }),
})

export const patchReposOwnerRepoActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() }),
  json: EditActionRunnerOptionSchema,
  response: ActionRunnerSchema,
})

export const getReposOwnerRepoActionsRunsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      event: v.string(),
      branch: v.string(),
      status: v.string(),
      actor: v.string(),
      head_sha: v.string(),
      exclude_pull_requests: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ActionWorkflowRunsResponseSchema,
})

export const getReposOwnerRepoActionsRunsRunHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const deleteReposOwnerRepoActionsRunsRunHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postReposOwnerRepoActionsRunsRunApproveHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const getReposOwnerRepoActionsRunsRunArtifactsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ name: v.string() })),
  response: ActionArtifactsResponseSchema,
})

export const getReposOwnerRepoActionsRunsRunAttemptsAttemptHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    attempt: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const getReposOwnerRepoActionsRunsRunAttemptsAttemptJobsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    attempt: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      status: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ActionWorkflowJobsResponseSchema,
})

export const postReposOwnerRepoActionsRunsRunCancelHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const postReposOwnerRepoActionsRunsRunForceCancelHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const getReposOwnerRepoActionsRunsRunJobsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      status: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
      order: v.string(),
    }),
  ),
  response: ActionWorkflowJobsResponseSchema,
})

export const postReposOwnerRepoActionsRunsRunJobsJobIdRerunHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    job_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ActionWorkflowJobSchema,
})

export const getReposOwnerRepoActionsRunsRunLogsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postReposOwnerRepoActionsRunsRunRerunHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ActionWorkflowRunSchema,
})

export const postReposOwnerRepoActionsRunsRunRerunFailedJobsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    run: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getReposOwnerRepoActionsSecretsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(SecretSchema),
})

export const putReposOwnerRepoActionsSecretsSecretnameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), secretname: v.string() }),
  json: CreateOrUpdateSecretOptionSchema,
})

export const deleteReposOwnerRepoActionsSecretsSecretnameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), secretname: v.string() }),
})

export const getReposOwnerRepoActionsTasksHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ActionTaskResponseSchema,
})

export const getReposOwnerRepoActionsVariablesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ActionVariableSchema),
})

export const getReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }),
  response: ActionVariableSchema,
})

export const putReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }),
  json: UpdateVariableOptionSchema,
})

export const postReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }),
  json: CreateVariableOptionSchema,
})

export const deleteReposOwnerRepoActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }),
  response: ActionVariableSchema,
})

export const getReposOwnerRepoActionsWorkflowsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: ActionWorkflowResponseSchema,
})

export const getReposOwnerRepoActionsWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }),
  response: ActionWorkflowSchema,
})

export const putReposOwnerRepoActionsWorkflowsWorkflowIdDisableHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }),
})

export const postReposOwnerRepoActionsWorkflowsWorkflowIdDispatchesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }),
  query: v.partial(
    v.object({
      return_run_details: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      scoped_workflow_source_repo_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  json: CreateActionWorkflowDispatchSchema,
  response: RunDetailsSchema,
})

export const putReposOwnerRepoActionsWorkflowsWorkflowIdEnableHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }),
})

export const getReposOwnerRepoActionsWorkflowsWorkflowIdRunsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }),
  query: v.partial(
    v.object({
      event: v.string(),
      branch: v.string(),
      status: v.string(),
      actor: v.string(),
      head_sha: v.string(),
      exclude_pull_requests: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      scoped_workflow_source_repo_id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ActionWorkflowRunsResponseSchema,
})

export const getReposOwnerRepoActivitiesFeedsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ActivitySchema),
})

export const getReposOwnerRepoArchiveArchiveHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), archive: v.string() }),
  query: v.partial(
    v.object({
      path: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
})

export const getReposOwnerRepoAssigneesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(UserSchema),
})

export const getReposOwnerRepoAssigneesAssigneeHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), assignee: v.string() }),
})

export const postReposOwnerRepoAvatarHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: UpdateRepoAvatarOptionSchema,
})

export const deleteReposOwnerRepoAvatarHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const getReposOwnerRepoBranchProtectionsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(BranchProtectionSchema),
})

export const postReposOwnerRepoBranchProtectionsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateBranchProtectionOptionSchema,
  response: BranchProtectionSchema,
})

export const postReposOwnerRepoBranchProtectionsPriorityHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: UpdateBranchProtectionPrioriesSchema,
})

export const getReposOwnerRepoBranchProtectionsNameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), name: v.string() }),
  response: BranchProtectionSchema,
})

export const deleteReposOwnerRepoBranchProtectionsNameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), name: v.string() }),
})

export const patchReposOwnerRepoBranchProtectionsNameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), name: v.string() }),
  json: EditBranchProtectionOptionSchema,
  response: BranchProtectionSchema,
})

export const getReposOwnerRepoBranchesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: v.array(BranchSchema),
})

export const postReposOwnerRepoBranchesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateBranchRepoOptionSchema,
  response: BranchSchema,
})

export const getReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), branch: v.string() }),
  response: BranchSchema,
})

export const putReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), branch: v.string() }),
  json: UpdateBranchRepoOptionSchema,
})

export const deleteReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), branch: v.string() }),
})

export const patchReposOwnerRepoBranchesBranchHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), branch: v.string() }),
  json: RenameBranchRepoOptionSchema,
})

export const getReposOwnerRepoCodeSearchHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.object({
    q: v.string(),
    ref: v.optional(v.string()),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: CodeSearchResultsSchema,
})

export const getReposOwnerRepoCollaboratorsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getReposOwnerRepoCollaboratorsCollaboratorHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }),
})

export const putReposOwnerRepoCollaboratorsCollaboratorHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }),
  json: AddCollaboratorOptionSchema,
})

export const deleteReposOwnerRepoCollaboratorsCollaboratorHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }),
})

export const getReposOwnerRepoCollaboratorsCollaboratorPermissionHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }),
  response: RepoCollaboratorPermissionSchema,
})

export const getReposOwnerRepoCommitsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      sha: v.string(),
      path: v.string(),
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      until: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      stat: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      verification: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      files: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      not: v.string(),
    }),
  ),
  response: v.array(CommitSchema),
})

export const getReposOwnerRepoCommitsRefStatusHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), ref: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: CombinedStatusSchema,
})

export const getReposOwnerRepoCommitsRefStatusesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), ref: v.string() }),
  query: v.partial(
    v.object({
      sort: v.picklist(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex']),
      state: v.picklist(['pending', 'success', 'error', 'failure', 'warning']),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(CommitStatusSchema),
})

export const getReposOwnerRepoCommitsShaPullHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), sha: v.string() }),
  response: PullRequestSchema,
})

export const getReposOwnerRepoCompareBaseheadHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), basehead: v.string() }),
  query: v.partial(
    v.object({
      output: v.picklist(['diff', 'patch']),
      verification: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      files: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: CompareSchema,
})

export const getReposOwnerRepoContentsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(v.object({ ref: v.string() })),
  response: v.array(ContentsResponseSchema),
})

export const postReposOwnerRepoContentsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: ChangeFilesOptionsSchema,
  response: FilesResponseSchema,
})

export const getReposOwnerRepoContentsExtFilepathHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), filepath: v.string() }),
  query: v.partial(v.object({ ref: v.string(), includes: v.string() })),
  response: ContentsExtResponseSchema,
})

export const getReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), filepath: v.string() }),
  query: v.partial(v.object({ ref: v.string() })),
  response: ContentsResponseSchema,
})

export const putReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), filepath: v.string() }),
  json: UpdateFileOptionsSchema,
  response: FileResponseSchema,
})

export const postReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), filepath: v.string() }),
  json: CreateFileOptionsSchema,
  response: FileResponseSchema,
})

export const deleteReposOwnerRepoContentsFilepathHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), filepath: v.string() }),
  json: DeleteFileOptionsSchema,
  response: FileDeleteResponseSchema,
})

export const postReposOwnerRepoDiffpatchHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: ApplyDiffPatchFileOptionsSchema,
  response: FileResponseSchema,
})

export const getReposOwnerRepoEditorconfigFilepathHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), filepath: v.string() }),
  query: v.partial(v.object({ ref: v.string() })),
})

export const getReposOwnerRepoFileContentsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.object({ ref: v.optional(v.string()), body: v.string() }),
  response: v.array(ContentsResponseSchema),
})

export const postReposOwnerRepoFileContentsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(v.object({ ref: v.string() })),
  json: GetFilesOptionsSchema,
  response: v.array(ContentsResponseSchema),
})

export const getReposOwnerRepoForksHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RepositorySchema),
})

export const postReposOwnerRepoForksHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateForkOptionSchema,
  response: RepositorySchema,
})

export const getReposOwnerRepoGitBlobsShaHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), sha: v.string() }),
  response: GitBlobResponseSchema,
})

export const getReposOwnerRepoGitCommitsShaHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), sha: v.string() }),
  query: v.partial(
    v.object({
      stat: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      verification: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      files: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: CommitSchema,
})

export const getReposOwnerRepoGitCommitsShaDiffTypeHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    sha: v.string(),
    diffType: v.picklist(['diff', 'patch']),
  }),
  response: v.string(),
})

export const getReposOwnerRepoGitNotesShaHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), sha: v.string() }),
  query: v.partial(
    v.object({
      verification: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      files: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: NoteSchema,
})

export const getReposOwnerRepoGitRefsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(ReferenceSchema),
})

export const getReposOwnerRepoGitRefsRefHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), ref: v.string() }),
  response: v.array(ReferenceSchema),
})

export const getReposOwnerRepoGitTagsShaHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), sha: v.string() }),
  response: AnnotatedTagSchema,
})

export const getReposOwnerRepoGitTreesShaHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), sha: v.string() }),
  query: v.partial(
    v.object({
      recursive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: GitTreeResponseSchema,
})

export const getReposOwnerRepoHooksHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(HookSchema),
})

export const postReposOwnerRepoHooksHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateHookOptionSchema,
  response: HookSchema,
})

export const getReposOwnerRepoHooksGitHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(GitHookSchema),
})

export const getReposOwnerRepoHooksGitIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), id: v.string() }),
  response: GitHookSchema,
})

export const deleteReposOwnerRepoHooksGitIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), id: v.string() }),
})

export const patchReposOwnerRepoHooksGitIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), id: v.string() }),
  json: EditGitHookOptionSchema,
  response: GitHookSchema,
})

export const getReposOwnerRepoHooksIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: HookSchema,
})

export const deleteReposOwnerRepoHooksIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoHooksIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditHookOptionSchema,
  response: HookSchema,
})

export const getReposOwnerRepoHooksIdDeliveriesHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(HookDeliverySchema),
})

export const getReposOwnerRepoHooksIdDeliveriesUuidHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    uuid: v.string(),
  }),
  response: HookDeliverySchema,
})

export const postReposOwnerRepoHooksIdTestsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ ref: v.string() })),
})

export const getReposOwnerRepoIssueConfigHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: IssueConfigSchema,
})

export const getReposOwnerRepoIssueConfigValidateHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: IssueConfigValidationSchema,
})

export const getReposOwnerRepoIssueTemplatesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(IssueTemplateSchema),
})

export const getReposOwnerRepoIssuesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      state: v.picklist(['closed', 'open', 'all']),
      labels: v.string(),
      q: v.string(),
      type: v.picklist(['issues', 'pulls']),
      milestones: v.string(),
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      created_by: v.string(),
      assigned_by: v.string(),
      mentioned_by: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(IssueSchema),
})

export const postReposOwnerRepoIssuesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateIssueOptionSchema,
  response: IssueSchema,
})

export const getReposOwnerRepoIssuesCommentsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(CommentSchema),
})

export const getReposOwnerRepoIssuesCommentsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: CommentSchema,
})

export const deleteReposOwnerRepoIssuesCommentsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoIssuesCommentsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditIssueCommentOptionSchema,
  response: CommentSchema,
})

export const getReposOwnerRepoIssuesCommentsIdAssetsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(AttachmentSchema),
})

export const postReposOwnerRepoIssuesCommentsIdAssetsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ name: v.string() })),
  form: v.object({ attachment: v.pipe(v.file(), v.description('attachment to upload')) }),
  response: AttachmentSchema,
})

export const getReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    attachment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: AttachmentSchema,
})

export const deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    attachment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    attachment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditAttachmentOptionsSchema,
  response: AttachmentSchema,
})

export const getReposOwnerRepoIssuesCommentsIdReactionsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(ReactionSchema),
})

export const postReposOwnerRepoIssuesCommentsIdReactionsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditReactionOptionSchema,
  response: ReactionSchema,
})

export const deleteReposOwnerRepoIssuesCommentsIdReactionsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditReactionOptionSchema,
})

export const getReposOwnerRepoIssuesPinnedHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(IssueSchema),
})

export const getReposOwnerRepoIssuesIndexHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: IssueSchema,
})

export const deleteReposOwnerRepoIssuesIndexHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoIssuesIndexHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditIssueOptionSchema,
  response: IssueSchema,
})

export const getReposOwnerRepoIssuesIndexAssetsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(AttachmentSchema),
})

export const postReposOwnerRepoIssuesIndexAssetsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ name: v.string() })),
  form: v.object({ attachment: v.pipe(v.file(), v.description('attachment to upload')) }),
  response: AttachmentSchema,
})

export const getReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    attachment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: AttachmentSchema,
})

export const deleteReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    attachment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoIssuesIndexAssetsAttachmentIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    attachment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditAttachmentOptionsSchema,
  response: AttachmentSchema,
})

export const postReposOwnerRepoIssuesIndexAssigneesHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: IssueAssigneesOptionSchema,
  response: IssueSchema,
})

export const deleteReposOwnerRepoIssuesIndexAssigneesHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: IssueAssigneesOptionSchema,
  response: IssueSchema,
})

export const getReposOwnerRepoIssuesIndexAssigneesAssigneeHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    assignee: v.string(),
  }),
})

export const getReposOwnerRepoIssuesIndexBlocksHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), index: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(IssueSchema),
})

export const postReposOwnerRepoIssuesIndexBlocksHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), index: v.string() }),
  json: IssueMetaSchema,
  response: IssueSchema,
})

export const deleteReposOwnerRepoIssuesIndexBlocksHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), index: v.string() }),
  json: IssueMetaSchema,
  response: IssueSchema,
})

export const getReposOwnerRepoIssuesIndexCommentsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.array(CommentSchema),
})

export const postReposOwnerRepoIssuesIndexCommentsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateIssueCommentOptionSchema,
  response: CommentSchema,
})

export const deleteReposOwnerRepoIssuesIndexCommentsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoIssuesIndexCommentsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditIssueCommentOptionSchema,
  response: CommentSchema,
})

export const postReposOwnerRepoIssuesIndexDeadlineHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditDeadlineOptionSchema,
  response: IssueDeadlineSchema,
})

export const getReposOwnerRepoIssuesIndexDependenciesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), index: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(IssueSchema),
})

export const postReposOwnerRepoIssuesIndexDependenciesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), index: v.string() }),
  json: IssueMetaSchema,
  response: IssueSchema,
})

export const deleteReposOwnerRepoIssuesIndexDependenciesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), index: v.string() }),
  json: IssueMetaSchema,
  response: IssueSchema,
})

export const getReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(LabelSchema),
})

export const putReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: IssueLabelsOptionSchema,
  response: v.array(LabelSchema),
})

export const postReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: IssueLabelsOptionSchema,
  response: v.array(LabelSchema),
})

export const deleteReposOwnerRepoIssuesIndexLabelsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const deleteReposOwnerRepoIssuesIndexLabelsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const putReposOwnerRepoIssuesIndexLockHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: LockIssueOptionSchema,
})

export const deleteReposOwnerRepoIssuesIndexLockHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postReposOwnerRepoIssuesIndexPinHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const deleteReposOwnerRepoIssuesIndexPinHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoIssuesIndexPinPositionHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    position: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getReposOwnerRepoIssuesIndexReactionsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ReactionSchema),
})

export const postReposOwnerRepoIssuesIndexReactionsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditReactionOptionSchema,
  response: ReactionSchema,
})

export const deleteReposOwnerRepoIssuesIndexReactionsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditReactionOptionSchema,
})

export const deleteReposOwnerRepoIssuesIndexStopwatchDeleteHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postReposOwnerRepoIssuesIndexStopwatchStartHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postReposOwnerRepoIssuesIndexStopwatchStopHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getReposOwnerRepoIssuesIndexSubscriptionsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getReposOwnerRepoIssuesIndexSubscriptionsCheckHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: WatchInfoSchema,
})

export const putReposOwnerRepoIssuesIndexSubscriptionsUserHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user: v.string(),
  }),
})

export const deleteReposOwnerRepoIssuesIndexSubscriptionsUserHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    user: v.string(),
  }),
})

export const getReposOwnerRepoIssuesIndexTimelineHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.array(TimelineCommentSchema),
})

export const getReposOwnerRepoIssuesIndexTimesHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      user: v.string(),
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TrackedTimeSchema),
})

export const postReposOwnerRepoIssuesIndexTimesHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: AddTimeOptionSchema,
  response: TrackedTimeSchema,
})

export const deleteReposOwnerRepoIssuesIndexTimesHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const deleteReposOwnerRepoIssuesIndexTimesIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getReposOwnerRepoKeysHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      key_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      fingerprint: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(DeployKeySchema),
})

export const postReposOwnerRepoKeysHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateKeyOptionSchema,
  response: DeployKeySchema,
})

export const postReposOwnerRepoKeysTokensHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateDeployKeyTokenOptionSchema,
  response: DeployKeySchema,
})

export const getReposOwnerRepoKeysIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: DeployKeySchema,
})

export const deleteReposOwnerRepoKeysIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getReposOwnerRepoLabelsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(LabelSchema),
})

export const postReposOwnerRepoLabelsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateLabelOptionSchema,
  response: LabelSchema,
})

export const getReposOwnerRepoLabelsIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), id: v.string() }),
  response: LabelSchema,
})

export const deleteReposOwnerRepoLabelsIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), id: v.string() }),
})

export const patchReposOwnerRepoLabelsIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), id: v.string() }),
  json: EditLabelOptionSchema,
  response: LabelSchema,
})

export const getReposOwnerRepoLanguagesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.record(
    v.string(),
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export const getReposOwnerRepoLicensesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(v.string()),
})

export const getReposOwnerRepoMediaFilepathHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), filepath: v.string() }),
  query: v.partial(v.object({ ref: v.string() })),
})

export const getReposOwnerRepoMergeQueueBranchHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), branch: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(MergeQueueEntrySchema),
})

export const deleteReposOwnerRepoMergeQueueBranchHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), branch: v.string() }),
})

export const postReposOwnerRepoMergeUpstreamHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: MergeUpstreamRequestSchema,
  response: MergeUpstreamResponseSchema,
})

export const getReposOwnerRepoMilestonesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      state: v.string(),
      name: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(MilestoneSchema),
})

export const postReposOwnerRepoMilestonesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateMilestoneOptionSchema,
  response: MilestoneSchema,
})

export const getReposOwnerRepoMilestonesIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), id: v.string() }),
  response: MilestoneSchema,
})

export const deleteReposOwnerRepoMilestonesIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), id: v.string() }),
})

export const patchReposOwnerRepoMilestonesIdHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), id: v.string() }),
  json: EditMilestoneOptionSchema,
  response: MilestoneSchema,
})

export const postReposOwnerRepoMirrorSyncHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const getReposOwnerRepoNewPinAllowedHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: NewIssuePinsAllowedSchema,
})

export const getReposOwnerRepoNotificationsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      all: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'status-types': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'subject-type': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['issue', 'pull', 'commit', 'repository'])),
      ),
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(NotificationThreadSchema),
})

export const putReposOwnerRepoNotificationsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      all: v.string(),
      'status-types': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'to-status': v.string(),
      last_read_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.array(NotificationThreadSchema),
})

export const getReposOwnerRepoProjectsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.object({
    state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.array(ProjectSchema),
})

export const postReposOwnerRepoProjectsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateProjectOptionSchema,
  response: ProjectSchema,
})

export const getReposOwnerRepoProjectsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectSchema,
})

export const deleteReposOwnerRepoProjectsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoProjectsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditProjectOptionSchema,
  response: ProjectSchema,
})

export const getReposOwnerRepoProjectsIdColumnsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ProjectColumnSchema),
})

export const postReposOwnerRepoProjectsIdColumnsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postReposOwnerRepoProjectsIdColumnsMoveHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: MoveProjectColumnsOptionSchema,
})

export const getReposOwnerRepoProjectsIdColumnsColumnIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectColumnSchema,
})

export const deleteReposOwnerRepoProjectsIdColumnsColumnIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoProjectsIdColumnsColumnIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postReposOwnerRepoProjectsIdColumnsColumnIdDefaultHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getReposOwnerRepoProjectsIdColumnsColumnIdIssuesHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(IssueSchema),
})

export const postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issue_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issue_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postReposOwnerRepoProjectsIdIssuesIssueIdMoveHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issue_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: MoveProjectIssueOptionSchema,
})

export const getReposOwnerRepoProjectsIdWorkflowsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ProjectWorkflowSchema),
})

export const postReposOwnerRepoProjectsIdWorkflowsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    workflow_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectWorkflowSchema,
})

export const deleteReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    workflow_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    workflow_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getReposOwnerRepoPullsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.object({
    base_branch: v.optional(v.string()),
    state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
    sort: v.optional(
      v.picklist([
        'oldest',
        'recentupdate',
        'recentclose',
        'leastupdate',
        'mostcomment',
        'leastcomment',
        'priority',
      ]),
    ),
    milestone: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      ),
    ),
    poster: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
  }),
  response: v.array(PullRequestSchema),
})

export const postReposOwnerRepoPullsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreatePullRequestOptionSchema,
  response: PullRequestSchema,
})

export const postReposOwnerRepoPullsCommentsIdResolveHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postReposOwnerRepoPullsCommentsIdUnresolveHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getReposOwnerRepoPullsPinnedHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(PullRequestSchema),
})

export const getReposOwnerRepoPullsBaseHeadHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), base: v.string(), head: v.string() }),
  response: PullRequestSchema,
})

export const getReposOwnerRepoPullsIndexHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: PullRequestSchema,
})

export const patchReposOwnerRepoPullsIndexHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditPullRequestOptionSchema,
  response: PullRequestSchema,
})

export const getReposOwnerRepoPullsIndexDiffTypeHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    diffType: v.picklist(['diff', 'patch']),
  }),
  query: v.partial(
    v.object({
      binary: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.string(),
})

export const postReposOwnerRepoPullsIndexCommentsIdRepliesHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreatePullReviewCommentReplyOptionsSchema,
  response: PullReviewCommentSchema,
})

export const getReposOwnerRepoPullsIndexCommitsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      verification: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      files: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(CommitSchema),
})

export const getReposOwnerRepoPullsIndexFilesHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      'skip-to': v.string(),
      whitespace: v.picklist(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all']),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ChangedFileSchema),
})

export const getReposOwnerRepoPullsIndexMergeHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postReposOwnerRepoPullsIndexMergeHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: MergePullRequestOptionSchema,
})

export const deleteReposOwnerRepoPullsIndexMergeHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getReposOwnerRepoPullsIndexMergeQueueHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: MergeQueueEntrySchema,
})

export const postReposOwnerRepoPullsIndexMergeQueueHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: AddToMergeQueueOptionSchema,
  response: MergeQueueEntrySchema,
})

export const deleteReposOwnerRepoPullsIndexMergeQueueHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postReposOwnerRepoPullsIndexRequestedReviewersHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: PullReviewRequestOptionsSchema,
  response: v.array(PullReviewSchema),
})

export const deleteReposOwnerRepoPullsIndexRequestedReviewersHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: PullReviewRequestOptionsSchema,
})

export const getReposOwnerRepoPullsIndexReviewsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(PullReviewSchema),
})

export const postReposOwnerRepoPullsIndexReviewsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreatePullReviewOptionsSchema,
  response: PullReviewSchema,
})

export const getReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: PullReviewSchema,
})

export const putReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: UpdatePullReviewOptionsSchema,
  response: PullReviewSchema,
})

export const postReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: SubmitPullReviewOptionsSchema,
  response: PullReviewSchema,
})

export const deleteReposOwnerRepoPullsIndexReviewsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getReposOwnerRepoPullsIndexReviewsIdCommentsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(PullReviewCommentSchema),
})

export const postReposOwnerRepoPullsIndexReviewsIdDismissalsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: DismissPullReviewOptionsSchema,
  response: PullReviewSchema,
})

export const postReposOwnerRepoPullsIndexReviewsIdUndismissalsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: PullReviewSchema,
})

export const postReposOwnerRepoPullsIndexUpdateHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    index: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ style: v.picklist(['merge', 'rebase']) })),
})

export const getReposOwnerRepoPushMirrorsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(PushMirrorSchema),
})

export const postReposOwnerRepoPushMirrorsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreatePushMirrorOptionSchema,
  response: PushMirrorSchema,
})

export const postReposOwnerRepoPushMirrorsSyncHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const getReposOwnerRepoPushMirrorsNameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), name: v.string() }),
  response: PushMirrorSchema,
})

export const deleteReposOwnerRepoPushMirrorsNameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), name: v.string() }),
})

export const getReposOwnerRepoRawFilepathHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), filepath: v.string() }),
  query: v.partial(v.object({ ref: v.string() })),
})

export const getReposOwnerRepoReleasesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      draft: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'pre-release': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      tag_filter: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ReleaseSchema),
})

export const postReposOwnerRepoReleasesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateReleaseOptionSchema,
  response: ReleaseSchema,
})

export const getReposOwnerRepoReleasesLatestHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: ReleaseSchema,
})

export const getReposOwnerRepoReleasesTagsTagHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), tag: v.string() }),
  response: ReleaseSchema,
})

export const deleteReposOwnerRepoReleasesTagsTagHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), tag: v.string() }),
})

export const getReposOwnerRepoReleasesIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ReleaseSchema,
})

export const deleteReposOwnerRepoReleasesIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoReleasesIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditReleaseOptionSchema,
  response: ReleaseSchema,
})

export const getReposOwnerRepoReleasesIdAssetsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: v.array(AttachmentSchema),
})

export const postReposOwnerRepoReleasesIdAssetsHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(v.object({ name: v.string() })),
  form: v.partial(
    v.object({ attachment: v.pipe(v.file(), v.description('attachment to upload')) }),
  ),
  response: AttachmentSchema,
})

export const getReposOwnerRepoReleasesIdAssetsAttachmentIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    attachment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: AttachmentSchema,
})

export const deleteReposOwnerRepoReleasesIdAssetsAttachmentIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    attachment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchReposOwnerRepoReleasesIdAssetsAttachmentIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    attachment_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditAttachmentOptionsSchema,
  response: AttachmentSchema,
})

export const getReposOwnerRepoReviewersHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(UserSchema),
})

export const getReposOwnerRepoSigningKeyGpgHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const getReposOwnerRepoSigningKeyPubHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const getReposOwnerRepoStargazersHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getReposOwnerRepoStatusesShaHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), sha: v.string() }),
  query: v.partial(
    v.object({
      sort: v.picklist(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex']),
      state: v.picklist(['pending', 'success', 'error', 'failure', 'warning']),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(CommitStatusSchema),
})

export const postReposOwnerRepoStatusesShaHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), sha: v.string() }),
  json: CreateStatusOptionSchema,
  response: CommitStatusSchema,
})

export const getReposOwnerRepoSubscribersHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getReposOwnerRepoSubscriptionHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: WatchInfoSchema,
})

export const putReposOwnerRepoSubscriptionHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: WatchInfoSchema,
})

export const deleteReposOwnerRepoSubscriptionHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const getReposOwnerRepoTagProtectionsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(TagProtectionSchema),
})

export const postReposOwnerRepoTagProtectionsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateTagProtectionOptionSchema,
  response: TagProtectionSchema,
})

export const getReposOwnerRepoTagProtectionsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TagProtectionSchema,
})

export const deleteReposOwnerRepoTagProtectionsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchReposOwnerRepoTagProtectionsIdHandler = defineHandler({
  param: v.object({
    owner: v.string(),
    repo: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EditTagProtectionOptionSchema,
  response: TagProtectionSchema,
})

export const getReposOwnerRepoTagsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TagSchema),
})

export const postReposOwnerRepoTagsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateTagOptionSchema,
  response: TagSchema,
})

export const getReposOwnerRepoTagsTagHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), tag: v.string() }),
  response: TagSchema,
})

export const deleteReposOwnerRepoTagsTagHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), tag: v.string() }),
})

export const getReposOwnerRepoTeamsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: v.array(TeamSchema),
})

export const getReposOwnerRepoTeamsTeamHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), team: v.string() }),
  response: TeamSchema,
})

export const putReposOwnerRepoTeamsTeamHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), team: v.string() }),
})

export const deleteReposOwnerRepoTeamsTeamHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), team: v.string() }),
})

export const getReposOwnerRepoTimesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      user: v.string(),
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TrackedTimeSchema),
})

export const getReposOwnerRepoTimesUserHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), user: v.string() }),
  response: v.array(TrackedTimeSchema),
})

export const getReposOwnerRepoTopicsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: TopicNameSchema,
})

export const putReposOwnerRepoTopicsHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: RepoTopicOptionsSchema,
})

export const putReposOwnerRepoTopicsTopicHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), topic: v.string() }),
})

export const deleteReposOwnerRepoTopicsTopicHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), topic: v.string() }),
})

export const postReposOwnerRepoTransferHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: TransferRepoOptionSchema,
  response: RepositorySchema,
})

export const postReposOwnerRepoTransferAcceptHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: RepositorySchema,
})

export const postReposOwnerRepoTransferRejectHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  response: RepositorySchema,
})

export const postReposOwnerRepoWikiNewHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  json: CreateWikiPageOptionsSchema,
  response: WikiPageSchema,
})

export const getReposOwnerRepoWikiPagePageNameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), pageName: v.string() }),
  response: WikiPageSchema,
})

export const deleteReposOwnerRepoWikiPagePageNameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), pageName: v.string() }),
})

export const patchReposOwnerRepoWikiPagePageNameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), pageName: v.string() }),
  json: CreateWikiPageOptionsSchema,
  response: WikiPageSchema,
})

export const getReposOwnerRepoWikiPagesHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(WikiPageMetaDataSchema),
})

export const getReposOwnerRepoWikiRevisionsPageNameHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string(), pageName: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: WikiCommitListSchema,
})

export const postReposTemplateOwnerTemplateRepoGenerateHandler = defineHandler({
  param: v.object({ template_owner: v.string(), template_repo: v.string() }),
  json: GenerateRepoOptionSchema,
  response: RepositorySchema,
})

export const getRepositoriesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: RepositorySchema,
})

export const getSearchCodeHandler = defineHandler({
  query: v.object({
    q: v.string(),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: TeamSchema,
})

export const deleteTeamsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchTeamsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: EditTeamOptionSchema,
  response: TeamSchema,
})

export const getTeamsIdActivitiesFeedsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ActivitySchema),
})

export const getTeamsIdMembersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getTeamsIdMembersUsernameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    username: v.string(),
  }),
  response: UserSchema,
})

export const putTeamsIdMembersUsernameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    username: v.string(),
  }),
})

export const deleteTeamsIdMembersUsernameHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    username: v.string(),
  }),
})

export const getTeamsIdReposHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RepositorySchema),
})

export const getTeamsIdReposOrgRepoHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    org: v.string(),
    repo: v.string(),
  }),
  response: RepositorySchema,
})

export const putTeamsIdReposOrgRepoHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    org: v.string(),
    repo: v.string(),
  }),
})

export const deleteTeamsIdReposOrgRepoHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    org: v.string(),
    repo: v.string(),
  }),
})

export const getTokenHandler = defineHandler({ response: CurrentAccessTokenSchema })

export const deleteTokenHandler = defineHandler({})

export const getTopicsSearchHandler = defineHandler({
  query: v.object({
    q: v.string(),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: TopicListResponseSchema,
})

export const getUserHandler = defineHandler({ response: UserSchema })

export const getUserActionsJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      status: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
      order: v.string(),
    }),
  ),
  response: ActionWorkflowJobsResponseSchema,
})

export const getUserActionsRunnersHandler = defineHandler({
  query: v.partial(
    v.object({
      disabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ActionRunnersResponseSchema,
})

export const postUserActionsRunnersRegistrationTokenHandler = defineHandler({})

export const getUserActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ runner_id: v.string() }),
  response: ActionRunnerSchema,
})

export const deleteUserActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ runner_id: v.string() }),
})

export const patchUserActionsRunnersRunnerIdHandler = defineHandler({
  param: v.object({ runner_id: v.string() }),
  json: EditActionRunnerOptionSchema,
  response: ActionRunnerSchema,
})

export const getUserActionsRunsHandler = defineHandler({
  query: v.partial(
    v.object({
      event: v.string(),
      branch: v.string(),
      status: v.string(),
      actor: v.string(),
      head_sha: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ActionWorkflowRunsResponseSchema,
})

export const putUserActionsSecretsSecretnameHandler = defineHandler({
  param: v.object({ secretname: v.string() }),
  json: CreateOrUpdateSecretOptionSchema,
})

export const deleteUserActionsSecretsSecretnameHandler = defineHandler({
  param: v.object({ secretname: v.string() }),
})

export const getUserActionsVariablesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ActionVariableSchema),
})

export const getUserActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ variablename: v.string() }),
  response: ActionVariableSchema,
})

export const putUserActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ variablename: v.string() }),
  json: UpdateVariableOptionSchema,
})

export const postUserActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ variablename: v.string() }),
  json: CreateVariableOptionSchema,
})

export const deleteUserActionsVariablesVariablenameHandler = defineHandler({
  param: v.object({ variablename: v.string() }),
})

export const getUserApplicationsOauth2Handler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(OAuth2ApplicationSchema),
})

export const postUserApplicationsOauth2Handler = defineHandler({
  json: CreateOAuth2ApplicationOptionsSchema,
  response: OAuth2ApplicationSchema,
})

export const getUserApplicationsOauth2IdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: OAuth2ApplicationSchema,
})

export const deleteUserApplicationsOauth2IdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchUserApplicationsOauth2IdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateOAuth2ApplicationOptionsSchema,
  response: OAuth2ApplicationSchema,
})

export const postUserAvatarHandler = defineHandler({ json: UpdateUserAvatarOptionSchema })

export const deleteUserAvatarHandler = defineHandler({})

export const getUserBlocksHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getUserBlocksUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
})

export const putUserBlocksUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(v.object({ note: v.string() })),
})

export const deleteUserBlocksUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
})

export const getUserEmailsHandler = defineHandler({ response: v.array(EmailSchema) })

export const postUserEmailsHandler = defineHandler({
  json: CreateEmailOptionSchema,
  response: v.array(EmailSchema),
})

export const deleteUserEmailsHandler = defineHandler({ json: DeleteEmailOptionSchema })

export const getUserFollowersHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getUserFollowingHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getUserFollowingUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
})

export const putUserFollowingUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
})

export const deleteUserFollowingUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
})

export const getUserGpgKeyTokenHandler = defineHandler({ response: v.string() })

export const postUserGpgKeyVerifyHandler = defineHandler({ response: GPGKeySchema })

export const getUserGpgKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(GPGKeySchema),
})

export const postUserGpgKeysHandler = defineHandler({
  json: CreateGPGKeyOptionSchema,
  response: GPGKeySchema,
})

export const getUserGpgKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: GPGKeySchema,
})

export const deleteUserGpgKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getUserHooksHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(HookSchema),
})

export const postUserHooksHandler = defineHandler({
  json: CreateHookOptionSchema,
  response: HookSchema,
})

export const getUserHooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: HookSchema,
})

export const deleteUserHooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchUserHooksIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditHookOptionSchema,
  response: HookSchema,
})

export const getUserKeysHandler = defineHandler({
  query: v.partial(
    v.object({
      fingerprint: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(PublicKeySchema),
})

export const postUserKeysHandler = defineHandler({
  json: CreateKeyOptionSchema,
  response: PublicKeySchema,
})

export const getUserKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: PublicKeySchema,
})

export const deleteUserKeysIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getUserOrgsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(OrganizationSchema),
})

export const getUserProjectsHandler = defineHandler({
  query: v.object({
    state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.array(ProjectSchema),
})

export const postUserProjectsHandler = defineHandler({
  json: CreateProjectOptionSchema,
  response: ProjectSchema,
})

export const getUserProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectSchema,
})

export const deleteUserProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchUserProjectsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditProjectOptionSchema,
  response: ProjectSchema,
})

export const getUserProjectsIdColumnsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ProjectColumnSchema),
})

export const postUserProjectsIdColumnsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postUserProjectsIdColumnsMoveHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: MoveProjectColumnsOptionSchema,
})

export const getUserProjectsIdColumnsColumnIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectColumnSchema,
})

export const deleteUserProjectsIdColumnsColumnIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchUserProjectsIdColumnsColumnIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditProjectColumnOptionSchema,
  response: ProjectColumnSchema,
})

export const postUserProjectsIdColumnsColumnIdDefaultHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const getUserProjectsIdColumnsColumnIdIssuesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(IssueSchema),
})

export const postUserProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issue_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const deleteUserProjectsIdColumnsColumnIdIssuesIssueIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    column_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issue_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const postUserProjectsIdIssuesIssueIdMoveHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    issue_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: MoveProjectIssueOptionSchema,
})

export const getUserProjectsIdWorkflowsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ProjectWorkflowSchema),
})

export const postUserProjectsIdWorkflowsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: CreateProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getUserProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    workflow_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  response: ProjectWorkflowSchema,
})

export const deleteUserProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    workflow_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
})

export const patchUserProjectsIdWorkflowsWorkflowIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    workflow_id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  json: EditProjectWorkflowOptionSchema,
  response: ProjectWorkflowSchema,
})

export const getUserReposHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RepositorySchema),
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
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RepositorySchema),
})

export const getUserStarredOwnerRepoHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const putUserStarredOwnerRepoHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const deleteUserStarredOwnerRepoHandler = defineHandler({
  param: v.object({ owner: v.string(), repo: v.string() }),
})

export const getUserStopwatchesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(StopWatchSchema),
})

export const getUserSubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RepositorySchema),
})

export const getUserTeamsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(TeamSchema),
})

export const getUserTimesHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      before: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: v.array(TrackedTimeSchema),
})

export const getUsersSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      q: v.string(),
      uid: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(v.object({ data: v.array(UserSchema), ok: v.boolean() })),
})

export const getUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: UserSchema,
})

export const getUsersUsernameActivitiesFeedsHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      'only-performed-by': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(ActivitySchema),
})

export const getUsersUsernameFollowersHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getUsersUsernameFollowingHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(UserSchema),
})

export const getUsersUsernameFollowingTargetHandler = defineHandler({
  param: v.object({ username: v.string(), target: v.string() }),
})

export const getUsersUsernameGpgKeysHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(GPGKeySchema),
})

export const getUsersUsernameHeatmapHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: v.array(UserHeatmapDataSchema),
})

export const getUsersUsernameKeysHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      fingerprint: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(PublicKeySchema),
})

export const getUsersUsernameOrgsHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(OrganizationSchema),
})

export const getUsersUsernameOrgsOrgPermissionsHandler = defineHandler({
  param: v.object({ username: v.string(), org: v.string() }),
  response: OrganizationPermissionsSchema,
})

export const getUsersUsernameProjectsHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.object({
    state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: v.array(ProjectSchema),
})

export const getUsersUsernameReposHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RepositorySchema),
})

export const getUsersUsernameStarredHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RepositorySchema),
})

export const getUsersUsernameSubscriptionsHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(RepositorySchema),
})

export const getUsersUsernameTokensHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(AccessTokenSchema),
})

export const postUsersUsernameTokensHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: CreateAccessTokenOptionSchema,
  response: AccessTokenSchema,
})

export const deleteUsersUsernameTokensTokenHandler = defineHandler({
  param: v.object({ username: v.string(), token: v.string() }),
})

export const getVersionHandler = defineHandler({ response: ServerVersionSchema })
