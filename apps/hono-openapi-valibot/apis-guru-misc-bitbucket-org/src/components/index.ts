import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ObjectSchema = v.pipe(
  v.pipe(
    v.looseObject({ type: v.string() }),
    v.description(
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
    ),
  ),
  v.metadata({ ref: 'object' }),
)

export type Object = v.InferOutput<typeof ObjectSchema>

export const LinkSchema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
    v.description('A link to a resource related to this object.'),
  ),
  v.metadata({ ref: 'link' }),
)

export type Link = v.InferOutput<typeof LinkSchema>

export const AccountLinksSchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ avatar: LinkSchema })),
    v.description('Links related to an Account.'),
  ),
  v.metadata({ ref: 'account_links' }),
)

export type AccountLinks = v.InferOutput<typeof AccountLinksSchema>

export const AccountSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          display_name: v.string(),
          links: AccountLinksSchema,
          username: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-]+$/)),
          uuid: v.string(),
        }),
      ),
      v.description('An account object.'),
    ),
  ]),
  v.metadata({ ref: 'account' }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AppUserSchema = v.pipe(
  v.intersect([
    AccountSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          account_id: v.pipe(v.string(), v.description("The user's Atlassian account ID.")),
          account_status: v.pipe(
            v.string(),
            v.description(
              'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
            ),
          ),
          kind: v.pipe(v.string(), v.description('The kind of App User.')),
        }),
      ),
      v.description('An app user object.'),
    ),
  ]),
  v.metadata({ ref: 'app_user' }),
)

export type AppUser = v.InferOutput<typeof AppUserSchema>

export const ApplicationPropertySchema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({ _attributes: v.array(v.picklist(['public', 'read_only'])) })),
    v.description(
      'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
    ),
  ),
  v.metadata({ ref: 'application_property' }),
)

export type ApplicationProperty = v.InferOutput<typeof ApplicationPropertySchema>

export const AuthorSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          raw: v.pipe(
            v.string(),
            v.description(
              'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
            ),
          ),
          user: AccountSchema,
        }),
      ),
      v.description('The author of a change in a repository'),
    ),
  ]),
  v.metadata({ ref: 'author' }),
)

export type Author = v.InferOutput<typeof AuthorSchema>

type BaseCommitType = v.InferOutput<typeof ObjectSchema> & {
  author?: v.InferOutput<typeof AuthorSchema> | undefined
  date?: string | undefined
  hash?: string | undefined
  message?: string | undefined
  parents?: BaseCommitType[] | undefined
  summary?:
    | {
        html?: string | undefined
        markup?: 'markdown' | 'creole' | 'plaintext' | undefined
        raw?: string | undefined
      }
    | undefined
}

export const BaseCommitSchema: v.GenericSchema<BaseCommitType> = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          author: AuthorSchema,
          date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          hash: v.pipe(v.string(), v.regex(/[0-9a-f]{7,}?/)),
          message: v.string(),
          parents: v.pipe(v.array(v.lazy(() => BaseCommitSchema)), v.minLength(0)),
          summary: v.partial(
            v.strictObject({
              html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
              markup: v.pipe(
                v.picklist(['markdown', 'creole', 'plaintext']),
                v.description(
                  'The type of markup language the raw content is to be interpreted in.',
                ),
              ),
              raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
            }),
          ),
        }),
      ),
      v.description('The common base type for both repository and snippet commits.'),
    ),
  ]),
  v.metadata({ ref: 'base_commit' }),
)

export type BaseCommit = v.InferOutput<typeof BaseCommitSchema>

export const ParticipantSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          approved: v.boolean(),
          participated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
            ),
          ),
          role: v.picklist(['PARTICIPANT', 'REVIEWER']),
          state: v.union([v.literal('approved'), v.literal('changes_requested'), v.null()]),
          user: AccountSchema,
        }),
      ),
      v.description("Object describing a user's role on resources like commits or pull requests."),
    ),
  ]),
  v.metadata({ ref: 'participant' }),
)

export type Participant = v.InferOutput<typeof ParticipantSchema>

export const TeamLinksSchema = v.pipe(
  v.intersect([
    AccountLinksSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          html: LinkSchema,
          members: LinkSchema,
          projects: LinkSchema,
          repositories: LinkSchema,
          self: LinkSchema,
        }),
      ),
      v.description('Links related to a Team.'),
    ),
  ]),
  v.metadata({ ref: 'team_links' }),
)

export type TeamLinks = v.InferOutput<typeof TeamLinksSchema>

export const TeamSchema = v.pipe(
  v.intersect([
    AccountSchema,
    v.pipe(v.partial(v.looseObject({ links: TeamLinksSchema })), v.description('A team object.')),
  ]),
  v.metadata({ ref: 'team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const ProjectSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          description: v.string(),
          has_publicly_visible_repos: v.pipe(
            v.boolean(),
            v.description(
              '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
            ),
          ),
          is_private: v.pipe(
            v.boolean(),
            v.description(
              '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
            ),
          ),
          key: v.pipe(v.string(), v.description("The project's key.")),
          links: v.partial(
            v.strictObject({
              avatar: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          name: v.pipe(v.string(), v.description('The name of the project.')),
          owner: TeamSchema,
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          uuid: v.pipe(v.string(), v.description("The project's immutable id.")),
        }),
      ),
      v.description(
        'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
      ),
    ),
  ]),
  v.metadata({ ref: 'project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

type BranchType = v.InferOutput<typeof RefSchema> & {
  default_merge_strategy?: string | undefined
  merge_strategies?: ('merge_commit' | 'squash' | 'fast_forward')[] | undefined
}

export const BranchSchema: v.GenericSchema<BranchType> = v.pipe(
  v.intersect([
    v.lazy(() => RefSchema),
    v.pipe(
      v.partial(
        v.looseObject({
          default_merge_strategy: v.pipe(
            v.string(),
            v.description('The default merge strategy for pull requests targeting this branch.'),
          ),
          merge_strategies: v.pipe(
            v.array(v.picklist(['merge_commit', 'squash', 'fast_forward'])),
            v.description('Available merge strategies for pull requests targeting this branch.'),
          ),
        }),
      ),
      v.description('A branch object, representing a branch in a repository.'),
    ),
  ]),
  v.metadata({ ref: 'branch' }),
)

export type Branch = v.InferOutput<typeof BranchSchema>

type RefType = {
  links?:
    | {
        commits?: { href?: string | undefined; name?: string | undefined } | undefined
        html?: { href?: string | undefined; name?: string | undefined } | undefined
        self?: { href?: string | undefined; name?: string | undefined } | undefined
      }
    | undefined
  name?: string | undefined
  target?: v.InferOutput<typeof CommitSchema> | undefined
  type: string
}

export const RefSchema: v.GenericSchema<RefType> = v.pipe(
  v.pipe(
    v.looseObject({
      links: v.optional(
        v.partial(
          v.strictObject({
            commits: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
            html: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
            self: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('The name of the ref.'))),
      target: v.optional(v.lazy(() => CommitSchema)),
      type: v.string(),
    }),
    v.description('A ref object, representing a branch or tag in a repository.'),
  ),
  v.metadata({ ref: 'ref' }),
)

export type Ref = v.InferOutput<typeof RefSchema>

type CommitType = v.InferOutput<typeof BaseCommitSchema> & {
  participants?: v.InferOutput<typeof ParticipantSchema>[] | undefined
  repository?: v.InferOutput<typeof RepositorySchema> | undefined
}

export const CommitSchema: v.GenericSchema<CommitType> = v.pipe(
  v.intersect([
    BaseCommitSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          participants: v.pipe(v.array(ParticipantSchema), v.minLength(0)),
          repository: v.lazy(() => RepositorySchema),
        }),
      ),
      v.description('A repository commit object.'),
    ),
  ]),
  v.metadata({ ref: 'commit' }),
)

export type Commit = v.InferOutput<typeof CommitSchema>

type RepositoryType = v.InferOutput<typeof ObjectSchema> & {
  created_on?: string | undefined
  description?: string | undefined
  fork_policy?: 'allow_forks' | 'no_public_forks' | 'no_forks' | undefined
  full_name?: string | undefined
  has_issues?: boolean | undefined
  has_wiki?: boolean | undefined
  is_private?: boolean | undefined
  language?: string | undefined
  links?:
    | {
        avatar?: { href?: string | undefined; name?: string | undefined } | undefined
        clone?: { href?: string | undefined; name?: string | undefined }[] | undefined
        commits?: { href?: string | undefined; name?: string | undefined } | undefined
        downloads?: { href?: string | undefined; name?: string | undefined } | undefined
        forks?: { href?: string | undefined; name?: string | undefined } | undefined
        hooks?: { href?: string | undefined; name?: string | undefined } | undefined
        html?: { href?: string | undefined; name?: string | undefined } | undefined
        pullrequests?: { href?: string | undefined; name?: string | undefined } | undefined
        self?: { href?: string | undefined; name?: string | undefined } | undefined
        watchers?: { href?: string | undefined; name?: string | undefined } | undefined
      }
    | undefined
  mainbranch?: v.InferOutput<typeof BranchSchema> | undefined
  name?: string | undefined
  owner?: v.InferOutput<typeof AccountSchema> | undefined
  parent?: RepositoryType | undefined
  project?: v.InferOutput<typeof ProjectSchema> | undefined
  scm?: 'git' | undefined
  size?: number | undefined
  updated_on?: string | undefined
  uuid?: string | undefined
}

export const RepositorySchema: v.GenericSchema<RepositoryType> = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          description: v.string(),
          fork_policy: v.pipe(
            v.picklist(['allow_forks', 'no_public_forks', 'no_forks']),
            v.description(
              '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
            ),
          ),
          full_name: v.pipe(
            v.string(),
            v.description(
              'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
            ),
          ),
          has_issues: v.boolean(),
          has_wiki: v.boolean(),
          is_private: v.boolean(),
          language: v.string(),
          links: v.partial(
            v.strictObject({
              avatar: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              clone: v.array(
                v.pipe(
                  v.partial(
                    v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() }),
                  ),
                  v.description('A link to a resource related to this object.'),
                ),
              ),
              commits: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              downloads: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              forks: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              hooks: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              pullrequests: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              watchers: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          mainbranch: v.lazy(() => BranchSchema),
          name: v.string(),
          owner: AccountSchema,
          parent: v.lazy(() => RepositorySchema),
          project: ProjectSchema,
          scm: v.literal('git'),
          size: v.pipe(v.number(), v.integer()),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          uuid: v.pipe(
            v.string(),
            v.description(
              "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
            ),
          ),
        }),
      ),
      v.description('A Bitbucket repository.'),
    ),
  ]),
  v.metadata({ ref: 'repository' }),
)

export type Repository = v.InferOutput<typeof RepositorySchema>

export const BranchingModelSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          branch_types: v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  kind: v.pipe(
                    v.picklist(['feature', 'bugfix', 'release', 'hotfix']),
                    v.description('The kind of branch.'),
                  ),
                  prefix: v.pipe(
                    v.string(),
                    v.description(
                      'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                    ),
                  ),
                }),
              ),
              v.minLength(0),
              v.maxLength(4),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The active branch types.'),
          ),
          development: v.strictObject({
            branch: v.optional(BranchSchema),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
          production: v.strictObject({
            branch: v.optional(BranchSchema),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
        }),
      ),
      v.description("A repository's branching model"),
    ),
  ]),
  v.metadata({ ref: 'branching_model' }),
)

export type BranchingModel = v.InferOutput<typeof BranchingModelSchema>

export const BranchingModelSettingsSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          branch_types: v.pipe(
            v.array(
              v.strictObject({
                enabled: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the branch type is enabled or not. A disabled branch type may contain an invalid `prefix`.',
                    ),
                  ),
                ),
                kind: v.pipe(
                  v.picklist(['feature', 'bugfix', 'release', 'hotfix']),
                  v.description('The kind of the branch type.'),
                ),
                prefix: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The `prefix` of an enabled branch type must be a valid branch prefix.Additionally, it cannot be blank, empty or `null`. The `prefix` for a disabled branch type can be empty or invalid.',
                    ),
                  ),
                ),
              }),
            ),
            v.minLength(0),
            v.maxLength(4),
            v.check((input) => new Set(input).size === input.length),
          ),
          development: v.partial(
            v.strictObject({
              is_valid: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
                ),
              ),
              use_mainbranch: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
                ),
              ),
            }),
          ),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          production: v.partial(
            v.strictObject({
              enabled: v.pipe(v.boolean(), v.description('Indicates if branch is enabled or not.')),
              is_valid: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description(
                  'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
                ),
              ),
              use_mainbranch: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
                ),
              ),
            }),
          ),
        }),
      ),
      v.description("A repository's branching model settings"),
    ),
  ]),
  v.metadata({ ref: 'branching_model_settings' }),
)

export type BranchingModelSettings = v.InferOutput<typeof BranchingModelSettingsSchema>

export const WorkspaceSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          is_private: v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
            ),
          ),
          links: v.partial(
            v.strictObject({
              avatar: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              members: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              owners: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              projects: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              repositories: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              snippets: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          name: v.pipe(v.string(), v.description('The name of the workspace.')),
          slug: v.pipe(
            v.string(),
            v.description('The short label that identifies this workspace.'),
          ),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          uuid: v.pipe(v.string(), v.description("The workspace's immutable id.")),
        }),
      ),
      v.description(
        'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
      ),
    ),
  ]),
  v.metadata({ ref: 'workspace' }),
)

export type Workspace = v.InferOutput<typeof WorkspaceSchema>

export const GroupSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          full_slug: v.pipe(
            v.string(),
            v.description(
              "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
            ),
          ),
          links: v.partial(
            v.strictObject({
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          name: v.string(),
          owner: AccountSchema,
          slug: v.pipe(
            v.string(),
            v.description(
              'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
            ),
          ),
          workspace: WorkspaceSchema,
        }),
      ),
      v.description('A group object'),
    ),
  ]),
  v.metadata({ ref: 'group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const BranchrestrictionSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          groups: v.pipe(v.array(GroupSchema), v.minLength(0)),
          users: v.pipe(v.array(AccountSchema), v.minLength(0)),
        }),
      ),
      v.description('A branch restriction rule.'),
    ),
  ]),
  v.metadata({ ref: 'branchrestriction' }),
)

export type Branchrestriction = v.InferOutput<typeof BranchrestrictionSchema>

type CommentType = v.InferOutput<typeof ObjectSchema> & {
  content?:
    | {
        html?: string | undefined
        markup?: 'markdown' | 'creole' | 'plaintext' | undefined
        raw?: string | undefined
      }
    | undefined
  created_on?: string | undefined
  deleted?: boolean | undefined
  id?: number | undefined
  inline?: { from?: number | undefined; path: string; to?: number | undefined } | undefined
  links?:
    | {
        code?: { href?: string | undefined; name?: string | undefined } | undefined
        html?: { href?: string | undefined; name?: string | undefined } | undefined
        self?: { href?: string | undefined; name?: string | undefined } | undefined
      }
    | undefined
  parent?: CommentType | undefined
  updated_on?: string | undefined
  user?: v.InferOutput<typeof AccountSchema> | undefined
}

export const CommentSchema: v.GenericSchema<CommentType> = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          content: v.partial(
            v.strictObject({
              html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
              markup: v.pipe(
                v.picklist(['markdown', 'creole', 'plaintext']),
                v.description(
                  'The type of markup language the raw content is to be interpreted in.',
                ),
              ),
              raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
            }),
          ),
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          deleted: v.boolean(),
          id: v.pipe(v.number(), v.integer()),
          inline: v.strictObject({
            from: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description("The comment's anchor line in the old version of the file."),
              ),
            ),
            path: v.pipe(
              v.string(),
              v.description('The path of the file this comment is anchored to.'),
            ),
            to: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description(
                  "The comment's anchor line in the new version of the file. If the 'from' line is also provided, this value will be removed.",
                ),
              ),
            ),
          }),
          links: v.partial(
            v.strictObject({
              code: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          parent: v.lazy(() => CommentSchema),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          user: AccountSchema,
        }),
      ),
      v.description(
        'The base type for all comments. This type should be considered abstract. Each of the "commentable" resources defines its own subtypes (e.g. `issue_comment`).',
      ),
    ),
  ]),
  v.metadata({ ref: 'comment' }),
)

export type Comment = v.InferOutput<typeof CommentSchema>

export const CommitCommentSchema = v.pipe(
  v.intersect([
    CommentSchema,
    v.pipe(v.partial(v.looseObject({ commit: CommitSchema })), v.description('A commit comment.')),
  ]),
  v.metadata({ ref: 'commit_comment' }),
)

export type CommitComment = v.InferOutput<typeof CommitCommentSchema>

export const CommitFileSchema = v.pipe(
  v.pipe(
    v.looseObject({
      attributes: v.optional(v.picklist(['link', 'executable', 'subrepository', 'binary', 'lfs'])),
      commit: v.optional(CommitSchema),
      escaped_path: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
          ),
        ),
      ),
      path: v.optional(v.pipe(v.string(), v.description('The path in the repository'))),
      type: v.string(),
    }),
    v.description('A file object, representing a file at a commit in a repository'),
  ),
  v.metadata({ ref: 'commit_file' }),
)

export type CommitFile = v.InferOutput<typeof CommitFileSchema>

export const CommitstatusSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description('A description of the build (e.g. "Unit tests in Bamboo")'),
          ),
          key: v.pipe(
            v.string(),
            v.description(
              'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
            ),
          ),
          links: v.partial(
            v.strictObject({
              commit: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          name: v.pipe(
            v.string(),
            v.description('An identifier for the build itself, e.g. BB-DEPLOY-1'),
          ),
          refname: v.pipe(
            v.string(),
            v.description(
              '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
            ),
          ),
          state: v.pipe(
            v.picklist(['INPROGRESS', 'SUCCESSFUL', 'STOPPED', 'FAILED']),
            v.description('Provides some indication of the status of this commit'),
          ),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
            ),
          ),
          uuid: v.pipe(v.string(), v.description("The commit status' id.")),
        }),
      ),
      v.description('A commit status object.'),
    ),
  ]),
  v.metadata({ ref: 'commitstatus' }),
)

export type Commitstatus = v.InferOutput<typeof CommitstatusSchema>

export const ComponentSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          id: v.pipe(v.number(), v.integer()),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          name: v.string(),
        }),
      ),
      v.description("A component as defined in a repository's issue tracker."),
    ),
  ]),
  v.metadata({ ref: 'component' }),
)

export type Component = v.InferOutput<typeof ComponentSchema>

export const DdevReportSchema = v.pipe(
  v.intersect([ObjectSchema, v.pipe(v.any(), v.description('A report for a commit.'))]),
  v.metadata({ ref: 'ddev_report' }),
)

export type DdevReport = v.InferOutput<typeof DdevReportSchema>

export const UserLinksSchema = v.pipe(
  v.intersect([
    AccountLinksSchema,
    v.pipe(
      v.partial(v.looseObject({ html: LinkSchema, repositories: LinkSchema, self: LinkSchema })),
      v.description('Links related to a User.'),
    ),
  ]),
  v.metadata({ ref: 'user_links' }),
)

export type UserLinks = v.InferOutput<typeof UserLinksSchema>

export const UserSchema = v.pipe(
  v.intersect([
    AccountSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          account_id: v.pipe(v.string(), v.description("The user's Atlassian account ID.")),
          account_status: v.pipe(
            v.string(),
            v.description(
              'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
            ),
          ),
          has_2fa_enabled: v.boolean(),
          is_staff: v.boolean(),
          links: UserLinksSchema,
          nickname: v.pipe(
            v.string(),
            v.description(
              'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
            ),
          ),
          website: v.string(),
        }),
      ),
      v.description('A user object.'),
    ),
  ]),
  v.metadata({ ref: 'user' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const DefaultReviewerAndTypeSchema = v.pipe(
  v.pipe(
    v.looseObject({
      reviewer_type: v.optional(v.string()),
      type: v.string(),
      user: v.optional(UserSchema),
    }),
    v.description('Object containing a user that is a default reviewer and the type of reviewer'),
  ),
  v.metadata({ ref: 'default_reviewer_and_type' }),
)

export type DefaultReviewerAndType = v.InferOutput<typeof DefaultReviewerAndTypeSchema>

export const DeployKeySchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          added_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          comment: v.pipe(
            v.string(),
            v.description('The comment parsed from the deploy key (if present)'),
          ),
          key: v.pipe(v.string(), v.description('The deploy key value.')),
          label: v.pipe(v.string(), v.description('The user-defined label for the deploy key')),
          last_used: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          owner: AccountSchema,
          repository: RepositorySchema,
        }),
      ),
      v.description('Represents deploy key for a repository.'),
    ),
  ]),
  v.metadata({ ref: 'deploy_key' }),
)

export type DeployKey = v.InferOutput<typeof DeployKeySchema>

export const DeploymentEnvironmentSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.string(), v.description('The name of the environment.')),
          uuid: v.pipe(v.string(), v.description('The UUID identifying the environment.')),
        }),
      ),
      v.description('A Bitbucket Deployment Environment.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_environment' }),
)

export type DeploymentEnvironment = v.InferOutput<typeof DeploymentEnvironmentSchema>

export const DeploymentReleaseSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          commit: CommitSchema,
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the release was created.'),
          ),
          name: v.pipe(v.string(), v.description('The name of the release.')),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Link to the pipeline that produced the release.'),
          ),
          uuid: v.pipe(v.string(), v.description('The UUID identifying the release.')),
        }),
      ),
      v.description('A Bitbucket Deployment Release.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_release' }),
)

export type DeploymentRelease = v.InferOutput<typeof DeploymentReleaseSchema>

export const DeploymentStateSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('The representation of the progress state of a deployment.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state' }),
)

export type DeploymentState = v.InferOutput<typeof DeploymentStateSchema>

export const DeploymentSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          environment: DeploymentEnvironmentSchema,
          release: DeploymentReleaseSchema,
          state: DeploymentStateSchema,
          uuid: v.pipe(v.string(), v.description('The UUID identifying the deployment.')),
        }),
      ),
      v.description('A Bitbucket Deployment.'),
    ),
  ]),
  v.metadata({ ref: 'deployment' }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentEnvironmentLockSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          environmentUuid: v.pipe(
            v.string(),
            v.description('The UUID identifying the environment.'),
          ),
        }),
      ),
      v.description('A Bitbucket Deployment Environment Lock.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_environment_lock' }),
)

export type DeploymentEnvironmentLock = v.InferOutput<typeof DeploymentEnvironmentLockSchema>

export const DeploymentStateCompletedStatusSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(v.partial(v.looseObject({})), v.description('The status of a completed deployment.')),
  ]),
  v.metadata({ ref: 'deployment_state_completed_status' }),
)

export type DeploymentStateCompletedStatus = v.InferOutput<
  typeof DeploymentStateCompletedStatusSchema
>

export const DeploymentStateCompletedSchema = v.pipe(
  v.intersect([
    DeploymentStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          completion_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the deployment completed.'),
          ),
          deployer: AccountSchema,
          name: v.pipe(
            v.literal('COMPLETED'),
            v.description('The name of deployment state (COMPLETED).'),
          ),
          start_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the deployment was started.'),
          ),
          status: DeploymentStateCompletedStatusSchema,
          url: v.pipe(v.pipe(v.string(), v.url()), v.description('Link to the deployment result.')),
        }),
      ),
      v.description('A Bitbucket Deployment COMPLETED deployment state.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_completed' }),
)

export type DeploymentStateCompleted = v.InferOutput<typeof DeploymentStateCompletedSchema>

export const DeploymentStateCompletedStatusFailedSchema = v.pipe(
  v.intersect([
    DeploymentStateCompletedStatusSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('FAILED'),
            v.description('The name of the completed deployment status (FAILED).'),
          ),
        }),
      ),
      v.description('A FAILED completed deployment status.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_completed_status_failed' }),
)

export type DeploymentStateCompletedStatusFailed = v.InferOutput<
  typeof DeploymentStateCompletedStatusFailedSchema
>

export const DeploymentStateCompletedStatusStoppedSchema = v.pipe(
  v.intersect([
    DeploymentStateCompletedStatusSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('STOPPED'),
            v.description('The name of the completed deployment status (STOPPED).'),
          ),
        }),
      ),
      v.description('A STOPPED completed deployment status.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_completed_status_stopped' }),
)

export type DeploymentStateCompletedStatusStopped = v.InferOutput<
  typeof DeploymentStateCompletedStatusStoppedSchema
>

export const DeploymentStateCompletedStatusSuccessfulSchema = v.pipe(
  v.intersect([
    DeploymentStateCompletedStatusSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('SUCCESSFUL'),
            v.description('The name of the completed deployment status (SUCCESSFUL).'),
          ),
        }),
      ),
      v.description('A SUCCESSFUL completed deployment status.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_completed_status_successful' }),
)

export type DeploymentStateCompletedStatusSuccessful = v.InferOutput<
  typeof DeploymentStateCompletedStatusSuccessfulSchema
>

export const DeploymentStateInProgressSchema = v.pipe(
  v.intersect([
    DeploymentStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          deployer: AccountSchema,
          name: v.pipe(
            v.literal('IN_PROGRESS'),
            v.description('The name of deployment state (IN_PROGRESS).'),
          ),
          start_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the deployment was started.'),
          ),
          url: v.pipe(v.pipe(v.string(), v.url()), v.description('Link to the deployment result.')),
        }),
      ),
      v.description('A Bitbucket Deployment IN_PROGRESS deployment state.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_in_progress' }),
)

export type DeploymentStateInProgress = v.InferOutput<typeof DeploymentStateInProgressSchema>

export const DeploymentStateUndeployedSchema = v.pipe(
  v.intersect([
    DeploymentStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('UNDEPLOYED'),
            v.description('The name of deployment state (UNDEPLOYED).'),
          ),
          trigger_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Link to trigger the deployment.'),
          ),
        }),
      ),
      v.description('A Bitbucket Deployment UNDEPLOYED deployment state.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_state_undeployed' }),
)

export type DeploymentStateUndeployed = v.InferOutput<typeof DeploymentStateUndeployedSchema>

export const DeploymentVariableSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          key: v.pipe(v.string(), v.description('The unique name of the variable.')),
          secured: v.pipe(
            v.boolean(),
            v.description(
              'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
            ),
          ),
          uuid: v.pipe(v.string(), v.description('The UUID identifying the variable.')),
          value: v.pipe(
            v.string(),
            v.description(
              'The value of the variable. If the variable is secured, this will be empty.',
            ),
          ),
        }),
      ),
      v.description('A Pipelines deployment variable.'),
    ),
  ]),
  v.metadata({ ref: 'deployment_variable' }),
)

export type DeploymentVariable = v.InferOutput<typeof DeploymentVariableSchema>

export const DeploymentsDdevDeploymentEnvironmentSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.string(), v.description('The name of the environment.')),
          uuid: v.pipe(v.string(), v.description('The UUID identifying the environment.')),
        }),
      ),
      v.description('A Bitbucket Deployment Environment.'),
    ),
  ]),
  v.metadata({ ref: 'deployments_ddev_deployment_environment' }),
)

export type DeploymentsDdevDeploymentEnvironment = v.InferOutput<
  typeof DeploymentsDdevDeploymentEnvironmentSchema
>

export const DeploymentsDdevDeploymentEnvironmentLockSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          environmentUuid: v.pipe(
            v.string(),
            v.description('The UUID identifying the environment.'),
          ),
        }),
      ),
      v.description('A Bitbucket Deployment Environment Lock.'),
    ),
  ]),
  v.metadata({ ref: 'deployments_ddev_deployment_environment_lock' }),
)

export type DeploymentsDdevDeploymentEnvironmentLock = v.InferOutput<
  typeof DeploymentsDdevDeploymentEnvironmentLockSchema
>

export const DeploymentsDdevPaginatedEnvironmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(DeploymentsDdevDeploymentEnvironmentSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of environments'),
  ),
  v.metadata({ ref: 'deployments_ddev_paginated_environments' }),
)

export type DeploymentsDdevPaginatedEnvironments = v.InferOutput<
  typeof DeploymentsDdevPaginatedEnvironmentsSchema
>

export const DeploymentsStgWestDeploymentEnvironmentSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.string(), v.description('The name of the environment.')),
          uuid: v.pipe(v.string(), v.description('The UUID identifying the environment.')),
        }),
      ),
      v.description('A Bitbucket Deployment Environment.'),
    ),
  ]),
  v.metadata({ ref: 'deployments_stg_west_deployment_environment' }),
)

export type DeploymentsStgWestDeploymentEnvironment = v.InferOutput<
  typeof DeploymentsStgWestDeploymentEnvironmentSchema
>

export const DeploymentsStgWestDeploymentEnvironmentLockSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          environmentUuid: v.pipe(
            v.string(),
            v.description('The UUID identifying the environment.'),
          ),
        }),
      ),
      v.description('A Bitbucket Deployment Environment Lock.'),
    ),
  ]),
  v.metadata({ ref: 'deployments_stg_west_deployment_environment_lock' }),
)

export type DeploymentsStgWestDeploymentEnvironmentLock = v.InferOutput<
  typeof DeploymentsStgWestDeploymentEnvironmentLockSchema
>

export const DeploymentsStgWestPaginatedEnvironmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(DeploymentsStgWestDeploymentEnvironmentSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of environments'),
  ),
  v.metadata({ ref: 'deployments_stg_west_paginated_environments' }),
)

export type DeploymentsStgWestPaginatedEnvironments = v.InferOutput<
  typeof DeploymentsStgWestPaginatedEnvironmentsSchema
>

export const DiffstatSchema = v.pipe(
  v.pipe(
    v.looseObject({
      lines_added: v.optional(v.pipe(v.number(), v.integer())),
      lines_removed: v.optional(v.pipe(v.number(), v.integer())),
      new: v.optional(CommitFileSchema),
      old: v.optional(CommitFileSchema),
      status: v.optional(v.picklist(['added', 'removed', 'modified', 'renamed'])),
      type: v.string(),
    }),
    v.description(
      'A diffstat object that includes a summary of changes made to a file between two commits.',
    ),
  ),
  v.metadata({ ref: 'diffstat' }),
)

export type Diffstat = v.InferOutput<typeof DiffstatSchema>

export const EffectiveRepoBranchingModelSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          branch_types: v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  kind: v.pipe(
                    v.picklist(['feature', 'bugfix', 'release', 'hotfix']),
                    v.description('The kind of branch.'),
                  ),
                  prefix: v.pipe(
                    v.string(),
                    v.description(
                      'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                    ),
                  ),
                }),
              ),
              v.minLength(0),
              v.maxLength(4),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The active branch types.'),
          ),
          development: v.strictObject({
            branch: v.optional(BranchSchema),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
          production: v.strictObject({
            branch: v.optional(BranchSchema),
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
        }),
      ),
      v.description("A repository's effective branching model"),
    ),
  ]),
  v.metadata({ ref: 'effective_repo_branching_model' }),
)

export type EffectiveRepoBranchingModel = v.InferOutput<typeof EffectiveRepoBranchingModelSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.looseObject({
      error: v.optional(
        v.strictObject({
          data: v.optional(
            v.pipe(
              v.partial(v.looseObject({})),
              v.description('Optional structured data that is endpoint-specific.'),
            ),
          ),
          detail: v.optional(v.string()),
          message: v.string(),
        }),
      ),
      type: v.string(),
    }),
    v.description(
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
    ),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ExportOptionsSchema = v.pipe(
  v.pipe(
    v.looseObject({
      include_attachments: v.optional(v.boolean()),
      project_key: v.optional(v.string()),
      project_name: v.optional(v.string()),
      send_email: v.optional(v.boolean()),
      type: v.string(),
    }),
    v.description('Options for issue export.'),
  ),
  v.metadata({ ref: 'export_options' }),
)

export type ExportOptions = v.InferOutput<typeof ExportOptionsSchema>

export const HookEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        category: v.pipe(v.string(), v.description('The category this event belongs to.')),
        description: v.pipe(
          v.string(),
          v.description('More detailed description of the webhook event type.'),
        ),
        event: v.pipe(
          v.picklist([
            'pullrequest:changes_request_created',
            'pullrequest:rejected',
            'issue:updated',
            'pullrequest:unapproved',
            'pullrequest:comment_deleted',
            'repo:commit_status_updated',
            'pullrequest:changes_request_removed',
            'pullrequest:comment_created',
            'repo:transfer',
            'pullrequest:fulfilled',
            'repo:commit_comment_created',
            'issue:comment_created',
            'project:updated',
            'pullrequest:comment_updated',
            'repo:created',
            'repo:fork',
            'repo:updated',
            'repo:push',
            'pullrequest:approved',
            'repo:deleted',
            'repo:commit_status_created',
            'repo:imported',
            'issue:created',
            'pullrequest:updated',
            'pullrequest:created',
          ]),
          v.description('The event identifier.'),
        ),
        label: v.pipe(v.string(), v.description('Summary of the webhook event type.')),
      }),
    ),
    v.description('An event, associated with a resource or subject type.'),
  ),
  v.metadata({ ref: 'hook_event' }),
)

export type HookEvent = v.InferOutput<typeof HookEventSchema>

export const MilestoneSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          id: v.pipe(v.number(), v.integer()),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          name: v.string(),
        }),
      ),
      v.description("A milestone as defined in a repository's issue tracker."),
    ),
  ]),
  v.metadata({ ref: 'milestone' }),
)

export type Milestone = v.InferOutput<typeof MilestoneSchema>

export const VersionSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          id: v.pipe(v.number(), v.integer()),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          name: v.string(),
        }),
      ),
      v.description("A version as defined in a repository's issue tracker."),
    ),
  ]),
  v.metadata({ ref: 'version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const IssueSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          assignee: AccountSchema,
          component: ComponentSchema,
          content: v.partial(
            v.strictObject({
              html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
              markup: v.pipe(
                v.picklist(['markdown', 'creole', 'plaintext']),
                v.description(
                  'The type of markup language the raw content is to be interpreted in.',
                ),
              ),
              raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
            }),
          ),
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          edited_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          id: v.pipe(v.number(), v.integer()),
          kind: v.picklist(['bug', 'enhancement', 'proposal', 'task']),
          links: v.partial(
            v.strictObject({
              attachments: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              comments: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              vote: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              watch: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          milestone: MilestoneSchema,
          priority: v.picklist(['trivial', 'minor', 'major', 'critical', 'blocker']),
          reporter: AccountSchema,
          repository: RepositorySchema,
          state: v.picklist([
            'new',
            'open',
            'resolved',
            'on hold',
            'invalid',
            'duplicate',
            'wontfix',
            'closed',
          ]),
          title: v.string(),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          version: VersionSchema,
          votes: v.pipe(v.number(), v.integer()),
        }),
      ),
      v.description('An issue.'),
    ),
  ]),
  v.metadata({ ref: 'issue' }),
)

export type Issue = v.InferOutput<typeof IssueSchema>

export const IssueAttachmentSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          name: v.string(),
        }),
      ),
      v.description(
        "An issue file attachment's meta data. Note this does not contain the file's actual contents.",
      ),
    ),
  ]),
  v.metadata({ ref: 'issue_attachment' }),
)

export type IssueAttachment = v.InferOutput<typeof IssueAttachmentSchema>

export const IssueChangeSchema = v.pipe(
  v.pipe(
    v.looseObject({
      changes: v.optional(
        v.partial(
          v.strictObject({
            assignee: v.partial(v.strictObject({ new: v.string(), old: v.string() })),
            component: v.partial(v.strictObject({ new: v.string(), old: v.string() })),
            content: v.partial(v.strictObject({ new: v.string(), old: v.string() })),
            kind: v.partial(v.strictObject({ new: v.string(), old: v.string() })),
            milestone: v.partial(v.strictObject({ new: v.string(), old: v.string() })),
            priority: v.partial(v.strictObject({ new: v.string(), old: v.string() })),
            state: v.partial(v.strictObject({ new: v.string(), old: v.string() })),
            title: v.partial(v.strictObject({ new: v.string(), old: v.string() })),
            version: v.partial(v.strictObject({ new: v.string(), old: v.string() })),
          }),
        ),
      ),
      created_on: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      issue: v.optional(IssueSchema),
      links: v.optional(
        v.partial(
          v.strictObject({
            issue: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
            self: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
      ),
      message: v.optional(
        v.partial(
          v.strictObject({
            html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
            markup: v.pipe(
              v.picklist(['markdown', 'creole', 'plaintext']),
              v.description('The type of markup language the raw content is to be interpreted in.'),
            ),
            raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
          }),
        ),
      ),
      name: v.optional(v.string()),
      type: v.string(),
      user: v.optional(AccountSchema),
    }),
    v.description('An issue change.'),
  ),
  v.metadata({ ref: 'issue_change' }),
)

export type IssueChange = v.InferOutput<typeof IssueChangeSchema>

export const IssueCommentSchema = v.pipe(
  v.intersect([
    CommentSchema,
    v.pipe(v.partial(v.looseObject({ issue: IssueSchema })), v.description('A issue comment.')),
  ]),
  v.metadata({ ref: 'issue_comment' }),
)

export type IssueComment = v.InferOutput<typeof IssueCommentSchema>

export const IssueJobStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of issues already imported/exported'),
        ),
        pct: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description('The percentage of issues already imported/exported'),
        ),
        phase: v.pipe(v.string(), v.description('The phase of the import/export job')),
        status: v.pipe(
          v.picklist(['ACCEPTED', 'STARTED', 'RUNNING', 'FAILURE']),
          v.description('The status of the import/export job'),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The total number of issues being imported/exported'),
        ),
        type: v.string(),
      }),
    ),
    v.description('The status of an import or export job'),
  ),
  v.metadata({ ref: 'issue_job_status' }),
)

export type IssueJobStatus = v.InferOutput<typeof IssueJobStatusSchema>

export const JiraProjectSchema = v.pipe(
  v.intersect([ObjectSchema, v.pipe(v.any(), v.description('A Jira Project.'))]),
  v.metadata({ ref: 'jira_project' }),
)

export type JiraProject = v.InferOutput<typeof JiraProjectSchema>

export const JiraSiteSchema = v.pipe(
  v.intersect([ObjectSchema, v.pipe(v.any(), v.description('A Jira Site.'))]),
  v.metadata({ ref: 'jira_site' }),
)

export type JiraSite = v.InferOutput<typeof JiraSiteSchema>

export const PageSchema = v.pipe(
  v.partial(
    v.strictObject({
      next: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
        ),
      ),
      page: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'Page number of the current results. This is an optional element that is not provided in all responses.',
        ),
      ),
      pagelen: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
        ),
      ),
      previous: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
        ),
      ),
      size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'page' }),
)

export type Page = v.InferOutput<typeof PageSchema>

export const PaginatedAccountsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(AccountSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of accounts.'),
  ),
  v.metadata({ ref: 'paginated_accounts' }),
)

export type PaginatedAccounts = v.InferOutput<typeof PaginatedAccountsSchema>

export const ReportAnnotationSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          annotation_type: v.pipe(
            v.picklist(['VULNERABILITY', 'CODE_SMELL', 'BUG']),
            v.description('The type of the report.'),
          ),
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the report was created.'),
          ),
          details: v.pipe(
            v.string(),
            v.description('The details to show to users when clicking on the annotation.'),
          ),
          external_id: v.pipe(
            v.string(),
            v.description(
              "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
            ),
          ),
          line: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
            ),
          ),
          link: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('A URL linking to the annotation in an external tool.'),
          ),
          path: v.pipe(
            v.string(),
            v.description(
              'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
            ),
          ),
          result: v.pipe(
            v.picklist(['PASSED', 'FAILED', 'SKIPPED', 'IGNORED']),
            v.description('The state of the report. May be set to PENDING and later updated.'),
          ),
          severity: v.pipe(
            v.picklist(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']),
            v.description('The severity of the annotation.'),
          ),
          summary: v.pipe(v.string(), v.description('The message to display to users.')),
          updated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the report was updated.'),
          ),
          uuid: v.pipe(
            v.string(),
            v.description('The UUID that can be used to identify the annotation.'),
          ),
        }),
      ),
      v.description('A report for a commit.'),
    ),
  ]),
  v.metadata({ ref: 'report_annotation' }),
)

export type ReportAnnotation = v.InferOutput<typeof ReportAnnotationSchema>

export const PaginatedAnnotationsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(ReportAnnotationSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paginated list of annotations.'),
  ),
  v.metadata({ ref: 'paginated_annotations' }),
)

export type PaginatedAnnotations = v.InferOutput<typeof PaginatedAnnotationsSchema>

export const PaginatedBranchesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(BranchSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of branches.'),
  ),
  v.metadata({ ref: 'paginated_branches' }),
)

export type PaginatedBranches = v.InferOutput<typeof PaginatedBranchesSchema>

export const PaginatedBranchrestrictionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(BranchrestrictionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of branch restriction rules.'),
  ),
  v.metadata({ ref: 'paginated_branchrestrictions' }),
)

export type PaginatedBranchrestrictions = v.InferOutput<typeof PaginatedBranchrestrictionsSchema>

export const PaginatedChangesetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(BaseCommitSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of commits.'),
  ),
  v.metadata({ ref: 'paginated_changeset' }),
)

export type PaginatedChangeset = v.InferOutput<typeof PaginatedChangesetSchema>

export const PaginatedCommitCommentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(CommitCommentSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of commit comments.'),
  ),
  v.metadata({ ref: 'paginated_commit_comments' }),
)

export type PaginatedCommitComments = v.InferOutput<typeof PaginatedCommitCommentsSchema>

export const PaginatedCommitstatusesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(CommitstatusSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of commit status objects.'),
  ),
  v.metadata({ ref: 'paginated_commitstatuses' }),
)

export type PaginatedCommitstatuses = v.InferOutput<typeof PaginatedCommitstatusesSchema>

export const PaginatedComponentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(ComponentSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of issue tracker components.'),
  ),
  v.metadata({ ref: 'paginated_components' }),
)

export type PaginatedComponents = v.InferOutput<typeof PaginatedComponentsSchema>

export const PaginatedDefaultReviewerAndTypeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(DefaultReviewerAndTypeSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of default reviewers with reviewer type.'),
  ),
  v.metadata({ ref: 'paginated_default_reviewer_and_type' }),
)

export type PaginatedDefaultReviewerAndType = v.InferOutput<
  typeof PaginatedDefaultReviewerAndTypeSchema
>

export const PaginatedDeployKeysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(DeployKeySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of deploy keys.'),
  ),
  v.metadata({ ref: 'paginated_deploy_keys' }),
)

export type PaginatedDeployKeys = v.InferOutput<typeof PaginatedDeployKeysSchema>

export const PaginatedDeploymentVariableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(DeploymentVariableSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of deployment variables.'),
  ),
  v.metadata({ ref: 'paginated_deployment_variable' }),
)

export type PaginatedDeploymentVariable = v.InferOutput<typeof PaginatedDeploymentVariableSchema>

export const PaginatedDeploymentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(DeploymentSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of deployments'),
  ),
  v.metadata({ ref: 'paginated_deployments' }),
)

export type PaginatedDeployments = v.InferOutput<typeof PaginatedDeploymentsSchema>

export const PaginatedDiffstatsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(DiffstatSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of diffstats.'),
  ),
  v.metadata({ ref: 'paginated_diffstats' }),
)

export type PaginatedDiffstats = v.InferOutput<typeof PaginatedDiffstatsSchema>

export const PaginatedEnvironmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(DeploymentEnvironmentSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of environments'),
  ),
  v.metadata({ ref: 'paginated_environments' }),
)

export type PaginatedEnvironments = v.InferOutput<typeof PaginatedEnvironmentsSchema>

export const PaginatedFilesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(CommitFileSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of commit_file objects.'),
  ),
  v.metadata({ ref: 'paginated_files' }),
)

export type PaginatedFiles = v.InferOutput<typeof PaginatedFilesSchema>

export const PaginatedHookEventsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(HookEventSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of webhook types available to subscribe on.'),
  ),
  v.metadata({ ref: 'paginated_hook_events' }),
)

export type PaginatedHookEvents = v.InferOutput<typeof PaginatedHookEventsSchema>

export const PaginatedIssueAttachmentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(v.array(IssueAttachmentSchema), v.minLength(0)),
      }),
    ),
    v.description('A paginated list of issue attachments.'),
  ),
  v.metadata({ ref: 'paginated_issue_attachments' }),
)

export type PaginatedIssueAttachments = v.InferOutput<typeof PaginatedIssueAttachmentsSchema>

export const PaginatedIssueCommentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(IssueCommentSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of issue comments.'),
  ),
  v.metadata({ ref: 'paginated_issue_comments' }),
)

export type PaginatedIssueComments = v.InferOutput<typeof PaginatedIssueCommentsSchema>

export const PaginatedIssuesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(IssueSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of issues.'),
  ),
  v.metadata({ ref: 'paginated_issues' }),
)

export type PaginatedIssues = v.InferOutput<typeof PaginatedIssuesSchema>

export const PaginatedLogEntriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(v.array(IssueChangeSchema), v.minLength(0)),
      }),
    ),
    v.description('A paginated list of issue changes.'),
  ),
  v.metadata({ ref: 'paginated_log_entries' }),
)

export type PaginatedLogEntries = v.InferOutput<typeof PaginatedLogEntriesSchema>

export const PaginatedMilestonesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(MilestoneSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of issue tracker milestones.'),
  ),
  v.metadata({ ref: 'paginated_milestones' }),
)

export type PaginatedMilestones = v.InferOutput<typeof PaginatedMilestonesSchema>

export const PipelineCacheSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the cache was created.'),
          ),
          file_size_bytes: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The size of the file containing the archive of the cache.'),
          ),
          key_hash: v.pipe(v.string(), v.description('The key hash of the cache version.')),
          name: v.pipe(v.string(), v.description('The name of the cache.')),
          path: v.pipe(
            v.string(),
            v.description('The path where the cache contents were retrieved from.'),
          ),
          pipeline_uuid: v.pipe(
            v.string(),
            v.description('The UUID of the pipeline that created the cache.'),
          ),
          step_uuid: v.pipe(
            v.string(),
            v.description('The uuid of the step that created the cache.'),
          ),
          uuid: v.pipe(v.string(), v.description('The UUID identifying the pipeline cache.')),
        }),
      ),
      v.description('A representation of metadata for a pipeline cache for given repository.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_cache' }),
)

export type PipelineCache = v.InferOutput<typeof PipelineCacheSchema>

export const PaginatedPipelineCachesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineCacheSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of pipeline caches'),
  ),
  v.metadata({ ref: 'paginated_pipeline_caches' }),
)

export type PaginatedPipelineCaches = v.InferOutput<typeof PaginatedPipelineCachesSchema>

export const PipelineSshPublicKeySchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          key: v.pipe(v.string(), v.description('The base64 encoded public key.')),
          key_type: v.pipe(v.string(), v.description('The type of the public key.')),
          md5_fingerprint: v.pipe(
            v.string(),
            v.description('The MD5 fingerprint of the public key.'),
          ),
          sha256_fingerprint: v.pipe(
            v.string(),
            v.description('The SHA-256 fingerprint of the public key.'),
          ),
        }),
      ),
      v.description('A Pipelines known host public key.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_ssh_public_key' }),
)

export type PipelineSshPublicKey = v.InferOutput<typeof PipelineSshPublicKeySchema>

export const PipelineKnownHostSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          hostname: v.pipe(v.string(), v.description('The hostname of the known host.')),
          public_key: PipelineSshPublicKeySchema,
          uuid: v.pipe(v.string(), v.description('The UUID identifying the known host.')),
        }),
      ),
      v.description('A Pipelines known host.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_known_host' }),
)

export type PipelineKnownHost = v.InferOutput<typeof PipelineKnownHostSchema>

export const PaginatedPipelineKnownHostsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineKnownHostSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of known hosts.'),
  ),
  v.metadata({ ref: 'paginated_pipeline_known_hosts' }),
)

export type PaginatedPipelineKnownHosts = v.InferOutput<typeof PaginatedPipelineKnownHostsSchema>

export const PipelineScheduleExecutionSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(v.partial(v.looseObject({})), v.description('A Pipelines schedule execution.')),
  ]),
  v.metadata({ ref: 'pipeline_schedule_execution' }),
)

export type PipelineScheduleExecution = v.InferOutput<typeof PipelineScheduleExecutionSchema>

export const PaginatedPipelineScheduleExecutionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineScheduleExecutionSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of the executions of a schedule.'),
  ),
  v.metadata({ ref: 'paginated_pipeline_schedule_executions' }),
)

export type PaginatedPipelineScheduleExecutions = v.InferOutput<
  typeof PaginatedPipelineScheduleExecutionsSchema
>

export const PipelineSelectorSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          pattern: v.pipe(
            v.string(),
            v.description('The name of the matching pipeline definition.'),
          ),
          type: v.pipe(
            v.picklist(['branches', 'tags', 'bookmarks', 'default', 'custom']),
            v.description('The type of selector.'),
          ),
        }),
      ),
      v.description(
        'A representation of the selector that was used to identify the pipeline in the YML file.',
      ),
    ),
  ]),
  v.metadata({ ref: 'pipeline_selector' }),
)

export type PipelineSelector = v.InferOutput<typeof PipelineSelectorSchema>

export const PipelineTargetSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('A representation of the target that a pipeline executes on.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_target' }),
)

export type PipelineTarget = v.InferOutput<typeof PipelineTargetSchema>

export const PipelineScheduleSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the schedule was created.'),
          ),
          cron_pattern: v.pipe(
            v.string(),
            v.description('The cron expression that the schedule applies.'),
          ),
          enabled: v.pipe(v.boolean(), v.description('Whether the schedule is enabled.')),
          selector: PipelineSelectorSchema,
          target: PipelineTargetSchema,
          updated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the schedule was updated.'),
          ),
          uuid: v.pipe(v.string(), v.description('The UUID identifying the schedule.')),
        }),
      ),
      v.description('A Pipelines schedule.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_schedule' }),
)

export type PipelineSchedule = v.InferOutput<typeof PipelineScheduleSchema>

export const PaginatedPipelineSchedulesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineScheduleSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of schedules'),
  ),
  v.metadata({ ref: 'paginated_pipeline_schedules' }),
)

export type PaginatedPipelineSchedules = v.InferOutput<typeof PaginatedPipelineSchedulesSchema>

export const PipelineImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description(
            'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
          ),
        ),
        password: v.pipe(
          v.string(),
          v.description(
            'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
          ),
        ),
        username: v.pipe(
          v.string(),
          v.description(
            'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
          ),
        ),
      }),
    ),
    v.description(
      'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
    ),
  ),
  v.metadata({ ref: 'pipeline_image' }),
)

export type PipelineImage = v.InferOutput<typeof PipelineImageSchema>

export const PipelineCommandSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        command: v.pipe(v.string(), v.description('The executable command.')),
        name: v.pipe(v.string(), v.description('The name of the command.')),
      }),
    ),
    v.description('An executable pipeline command.'),
  ),
  v.metadata({ ref: 'pipeline_command' }),
)

export type PipelineCommand = v.InferOutput<typeof PipelineCommandSchema>

export const PipelineStepStateSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('The representation of the progress state of a pipeline step.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state' }),
)

export type PipelineStepState = v.InferOutput<typeof PipelineStepStateSchema>

export const PipelineStepSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          completed_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
            ),
          ),
          image: PipelineImageSchema,
          script_commands: v.pipe(
            v.array(PipelineCommandSchema),
            v.description(
              'The list of build commands. These commands are executed in the build container.',
            ),
          ),
          setup_commands: v.pipe(
            v.array(PipelineCommandSchema),
            v.description(
              'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
            ),
          ),
          started_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
            ),
          ),
          state: PipelineStepStateSchema,
          uuid: v.pipe(v.string(), v.description('The UUID identifying the step.')),
        }),
      ),
      v.description(
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
      ),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step' }),
)

export type PipelineStep = v.InferOutput<typeof PipelineStepSchema>

export const PaginatedPipelineStepsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineStepSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of pipeline steps.'),
  ),
  v.metadata({ ref: 'paginated_pipeline_steps' }),
)

export type PaginatedPipelineSteps = v.InferOutput<typeof PaginatedPipelineStepsSchema>

export const PipelineVariableSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          key: v.pipe(v.string(), v.description('The unique name of the variable.')),
          secured: v.pipe(
            v.boolean(),
            v.description(
              'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
            ),
          ),
          uuid: v.pipe(v.string(), v.description('The UUID identifying the variable.')),
          value: v.pipe(
            v.string(),
            v.description(
              'The value of the variable. If the variable is secured, this will be empty.',
            ),
          ),
        }),
      ),
      v.description('A Pipelines variable.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_variable' }),
)

export type PipelineVariable = v.InferOutput<typeof PipelineVariableSchema>

export const PaginatedPipelineVariablesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineVariableSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of variables.'),
  ),
  v.metadata({ ref: 'paginated_pipeline_variables' }),
)

export type PaginatedPipelineVariables = v.InferOutput<typeof PaginatedPipelineVariablesSchema>

export const PipelineStateSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('The representation of the progress state of a pipeline.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state' }),
)

export type PipelineState = v.InferOutput<typeof PipelineStateSchema>

export const PipelineTriggerSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('A representation of the trigger used for a pipeline.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_trigger' }),
)

export type PipelineTrigger = v.InferOutput<typeof PipelineTriggerSchema>

export const PipelineSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          build_number: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The build number of the pipeline.'),
          ),
          build_seconds_used: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of build seconds used by this pipeline.'),
          ),
          completed_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
            ),
          ),
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the pipeline was created.'),
          ),
          creator: AccountSchema,
          repository: RepositorySchema,
          state: PipelineStateSchema,
          target: PipelineTargetSchema,
          trigger: PipelineTriggerSchema,
          uuid: v.pipe(v.string(), v.description('The UUID identifying the pipeline.')),
        }),
      ),
      v.description('A Bitbucket Pipeline. This represents an actual pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline' }),
)

export type Pipeline = v.InferOutput<typeof PipelineSchema>

export const PaginatedPipelinesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(PipelineSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paged list of pipelines'),
  ),
  v.metadata({ ref: 'paginated_pipelines' }),
)

export type PaginatedPipelines = v.InferOutput<typeof PaginatedPipelinesSchema>

export const ProjectDeployKeySchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          added_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          comment: v.pipe(
            v.string(),
            v.description('The comment parsed from the deploy key (if present)'),
          ),
          created_by: AccountSchema,
          key: v.pipe(v.string(), v.description('The deploy key value.')),
          label: v.pipe(v.string(), v.description('The user-defined label for the deploy key')),
          last_used: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          project: ProjectSchema,
        }),
      ),
      v.description('Represents deploy key for a project.'),
    ),
  ]),
  v.metadata({ ref: 'project_deploy_key' }),
)

export type ProjectDeployKey = v.InferOutput<typeof ProjectDeployKeySchema>

export const PaginatedProjectDeployKeysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(ProjectDeployKeySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of project deploy keys.'),
  ),
  v.metadata({ ref: 'paginated_project_deploy_keys' }),
)

export type PaginatedProjectDeployKeys = v.InferOutput<typeof PaginatedProjectDeployKeysSchema>

export const PaginatedProjectsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(ProjectSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of projects'),
  ),
  v.metadata({ ref: 'paginated_projects' }),
)

export type PaginatedProjects = v.InferOutput<typeof PaginatedProjectsSchema>

export const PullrequestEndpointSchema = v.pipe(
  v.partial(
    v.strictObject({
      branch: v.partial(
        v.strictObject({
          default_merge_strategy: v.pipe(
            v.string(),
            v.description(
              'The default merge strategy, when this endpoint is the destination of the pull request.',
            ),
          ),
          merge_strategies: v.pipe(
            v.array(v.picklist(['merge_commit', 'squash', 'fast_forward'])),
            v.description(
              'Available merge strategies, when this endpoint is the destination of the pull request.',
            ),
          ),
          name: v.string(),
        }),
      ),
      commit: v.partial(v.strictObject({ hash: v.pipe(v.string(), v.regex(/[0-9a-f]{7,}?/)) })),
      repository: RepositorySchema,
    }),
  ),
  v.metadata({ ref: 'pullrequest_endpoint' }),
)

export type PullrequestEndpoint = v.InferOutput<typeof PullrequestEndpointSchema>

export const PullrequestSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          author: AccountSchema,
          close_source_branch: v.pipe(
            v.boolean(),
            v.description(
              'A boolean flag indicating if merging the pull request closes the source branch.',
            ),
          ),
          closed_by: AccountSchema,
          comment_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The number of comments for a specific pull request.'),
          ),
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The ISO8601 timestamp the request was created.'),
          ),
          destination: PullrequestEndpointSchema,
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
            ),
          ),
          links: v.partial(
            v.strictObject({
              activity: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              approve: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              comments: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              commits: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              decline: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              diff: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              diffstat: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              merge: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          merge_commit: v.partial(
            v.strictObject({ hash: v.pipe(v.string(), v.regex(/[0-9a-f]{7,}?/)) }),
          ),
          participants: v.pipe(
            v.array(ParticipantSchema),
            v.description(
              "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
            ),
          ),
          reason: v.pipe(
            v.string(),
            v.description(
              'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
            ),
          ),
          rendered: v.pipe(
            v.partial(
              v.strictObject({
                description: v.partial(
                  v.strictObject({
                    html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
                    markup: v.pipe(
                      v.picklist(['markdown', 'creole', 'plaintext']),
                      v.description(
                        'The type of markup language the raw content is to be interpreted in.',
                      ),
                    ),
                    raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
                  }),
                ),
                reason: v.partial(
                  v.strictObject({
                    html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
                    markup: v.pipe(
                      v.picklist(['markdown', 'creole', 'plaintext']),
                      v.description(
                        'The type of markup language the raw content is to be interpreted in.',
                      ),
                    ),
                    raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
                  }),
                ),
                title: v.partial(
                  v.strictObject({
                    html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
                    markup: v.pipe(
                      v.picklist(['markdown', 'creole', 'plaintext']),
                      v.description(
                        'The type of markup language the raw content is to be interpreted in.',
                      ),
                    ),
                    raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
                  }),
                ),
              }),
            ),
            v.description(
              'User provided pull request text, interpreted in a markup language and rendered in HTML',
            ),
          ),
          reviewers: v.pipe(
            v.array(AccountSchema),
            v.description(
              "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
            ),
          ),
          source: PullrequestEndpointSchema,
          state: v.pipe(
            v.picklist(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']),
            v.description("The pull request's current status."),
          ),
          summary: v.partial(
            v.strictObject({
              html: v.pipe(v.string(), v.description("The user's content rendered as HTML.")),
              markup: v.pipe(
                v.picklist(['markdown', 'creole', 'plaintext']),
                v.description(
                  'The type of markup language the raw content is to be interpreted in.',
                ),
              ),
              raw: v.pipe(v.string(), v.description('The text as it was typed by a user.')),
            }),
          ),
          task_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The number of open tasks for a specific pull request.'),
          ),
          title: v.pipe(v.string(), v.description('Title of the pull request.')),
          updated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The ISO8601 timestamp the request was last updated.'),
          ),
        }),
      ),
      v.description('A pull request object.'),
    ),
  ]),
  v.metadata({ ref: 'pullrequest' }),
)

export type Pullrequest = v.InferOutput<typeof PullrequestSchema>

export const PullrequestCommentSchema = v.pipe(
  v.intersect([
    CommentSchema,
    v.pipe(
      v.partial(v.looseObject({ pullrequest: PullrequestSchema })),
      v.description('A pullrequest comment.'),
    ),
  ]),
  v.metadata({ ref: 'pullrequest_comment' }),
)

export type PullrequestComment = v.InferOutput<typeof PullrequestCommentSchema>

export const PaginatedPullrequestCommentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(PullrequestCommentSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of pullrequest comments.'),
  ),
  v.metadata({ ref: 'paginated_pullrequest_comments' }),
)

export type PaginatedPullrequestComments = v.InferOutput<typeof PaginatedPullrequestCommentsSchema>

export const PaginatedPullrequestsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(PullrequestSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of pullrequests.'),
  ),
  v.metadata({ ref: 'paginated_pullrequests' }),
)

export type PaginatedPullrequests = v.InferOutput<typeof PaginatedPullrequestsSchema>

export const PaginatedRefsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(RefSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of refs.'),
  ),
  v.metadata({ ref: 'paginated_refs' }),
)

export type PaginatedRefs = v.InferOutput<typeof PaginatedRefsSchema>

export const ReportDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        title: v.pipe(
          v.string(),
          v.description('A string describing what this data field represents.'),
        ),
        type: v.pipe(
          v.picklist(['BOOLEAN', 'DATE', 'DURATION', 'LINK', 'NUMBER', 'PERCENTAGE', 'TEXT']),
          v.description(
            'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
          ),
        ),
        value: v.pipe(v.object({}), v.description('The value of the data element.')),
      }),
    ),
    v.description('A key-value element that will be displayed along with the report.'),
  ),
  v.metadata({ ref: 'report_data' }),
)

export type ReportData = v.InferOutput<typeof ReportDataSchema>

export const ReportSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          created_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the report was created.'),
          ),
          data: v.pipe(
            v.array(ReportDataSchema),
            v.description(
              'An array of data fields to display information on the report. Maximum 10.',
            ),
          ),
          details: v.pipe(
            v.string(),
            v.description('A string to describe the purpose of the report.'),
          ),
          external_id: v.pipe(
            v.string(),
            v.description(
              "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
            ),
          ),
          link: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('A URL linking to the results of the report in an external tool.'),
          ),
          logo_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'A URL to the report logo. If none is provided, the default insights logo will be used.',
            ),
          ),
          remote_link_enabled: v.pipe(
            v.boolean(),
            v.description(
              'If enabled, a remote link is created in Jira for the issue associated with the commit the report belongs to.',
            ),
          ),
          report_type: v.pipe(
            v.picklist(['SECURITY', 'COVERAGE', 'TEST', 'BUG']),
            v.description('The type of the report.'),
          ),
          reporter: v.pipe(
            v.string(),
            v.description('A string to describe the tool or company who created the report.'),
          ),
          result: v.pipe(
            v.picklist(['PASSED', 'FAILED', 'PENDING']),
            v.description('The state of the report. May be set to PENDING and later updated.'),
          ),
          title: v.pipe(v.string(), v.description('The title of the report.')),
          updated_on: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp when the report was updated.'),
          ),
          uuid: v.pipe(
            v.string(),
            v.description('The UUID that can be used to identify the report.'),
          ),
        }),
      ),
      v.description('A report for a commit.'),
    ),
  ]),
  v.metadata({ ref: 'report' }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const PaginatedReportsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.pipe(v.array(ReportSchema), v.minLength(0)),
          v.description('The values of the current page.'),
        ),
      }),
    ),
    v.description('A paginated list of reports.'),
  ),
  v.metadata({ ref: 'paginated_reports' }),
)

export type PaginatedReports = v.InferOutput<typeof PaginatedReportsSchema>

export const PaginatedRepositoriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(RepositorySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of repositories.'),
  ),
  v.metadata({ ref: 'paginated_repositories' }),
)

export type PaginatedRepositories = v.InferOutput<typeof PaginatedRepositoriesSchema>

export const RepositoryGroupPermissionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      group: v.optional(GroupSchema),
      links: v.optional(
        v.partial(
          v.strictObject({
            self: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
      ),
      permission: v.optional(v.picklist(['read', 'write', 'admin', 'none'])),
      repository: v.optional(RepositorySchema),
      type: v.string(),
    }),
    v.description("A group's permission for a given repository."),
  ),
  v.metadata({ ref: 'repository_group_permission' }),
)

export type RepositoryGroupPermission = v.InferOutput<typeof RepositoryGroupPermissionSchema>

export const PaginatedRepositoryGroupPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(RepositoryGroupPermissionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of repository group permissions.'),
  ),
  v.metadata({ ref: 'paginated_repository_group_permissions' }),
)

export type PaginatedRepositoryGroupPermissions = v.InferOutput<
  typeof PaginatedRepositoryGroupPermissionsSchema
>

export const RepositoryPermissionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      permission: v.optional(v.picklist(['read', 'write', 'admin', 'none'])),
      repository: v.optional(RepositorySchema),
      type: v.string(),
      user: v.optional(UserSchema),
    }),
    v.description("A user's permission for a given repository."),
  ),
  v.metadata({ ref: 'repository_permission' }),
)

export type RepositoryPermission = v.InferOutput<typeof RepositoryPermissionSchema>

export const PaginatedRepositoryPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(RepositoryPermissionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of repository permissions.'),
  ),
  v.metadata({ ref: 'paginated_repository_permissions' }),
)

export type PaginatedRepositoryPermissions = v.InferOutput<
  typeof PaginatedRepositoryPermissionsSchema
>

export const RepositoryUserPermissionSchema = v.pipe(
  v.pipe(
    v.looseObject({
      links: v.optional(
        v.partial(
          v.strictObject({
            self: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
      ),
      permission: v.optional(v.picklist(['read', 'write', 'admin', 'none'])),
      repository: v.optional(RepositorySchema),
      type: v.string(),
      user: v.optional(UserSchema),
    }),
    v.description("A user's direct permission for a given repository."),
  ),
  v.metadata({ ref: 'repository_user_permission' }),
)

export type RepositoryUserPermission = v.InferOutput<typeof RepositoryUserPermissionSchema>

export const PaginatedRepositoryUserPermissionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(RepositoryUserPermissionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of repository user permissions.'),
  ),
  v.metadata({ ref: 'paginated_repository_user_permissions' }),
)

export type PaginatedRepositoryUserPermissions = v.InferOutput<
  typeof PaginatedRepositoryUserPermissionsSchema
>

export const SnippetSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          creator: AccountSchema,
          id: v.pipe(v.number(), v.integer(), v.minValue(0)),
          is_private: v.boolean(),
          owner: AccountSchema,
          scm: v.pipe(v.literal('git'), v.description('The DVCS used to store the snippet.')),
          title: v.string(),
          updated_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
      v.description('A snippet object.'),
    ),
  ]),
  v.metadata({ ref: 'snippet' }),
)

export type Snippet = v.InferOutput<typeof SnippetSchema>

export const SnippetCommentSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          snippet: SnippetSchema,
        }),
      ),
      v.description('A comment on a snippet.'),
    ),
  ]),
  v.metadata({ ref: 'snippet_comment' }),
)

export type SnippetComment = v.InferOutput<typeof SnippetCommentSchema>

export const PaginatedSnippetCommentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(SnippetCommentSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of snippet comments.'),
  ),
  v.metadata({ ref: 'paginated_snippet_comments' }),
)

export type PaginatedSnippetComments = v.InferOutput<typeof PaginatedSnippetCommentsSchema>

export const SnippetCommitSchema = v.pipe(
  v.intersect([
    BaseCommitSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              diff: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              html: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          snippet: SnippetSchema,
        }),
      ),
      v.description(''),
    ),
  ]),
  v.metadata({ ref: 'snippet_commit' }),
)

export type SnippetCommit = v.InferOutput<typeof SnippetCommitSchema>

export const PaginatedSnippetCommitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(v.array(SnippetCommitSchema), v.minLength(0)),
      }),
    ),
    v.description('A paginated list of snippet commits.'),
  ),
  v.metadata({ ref: 'paginated_snippet_commit' }),
)

export type PaginatedSnippetCommit = v.InferOutput<typeof PaginatedSnippetCommitSchema>

export const PaginatedSnippetsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(SnippetSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of snippets.'),
  ),
  v.metadata({ ref: 'paginated_snippets' }),
)

export type PaginatedSnippets = v.InferOutput<typeof PaginatedSnippetsSchema>

export const SshKeySchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          comment: v.pipe(
            v.string(),
            v.description('The comment parsed from the SSH key (if present)'),
          ),
          created_on: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          key: v.pipe(v.string(), v.description('The SSH public key value in OpenSSH format.')),
          label: v.pipe(v.string(), v.description('The user-defined label for the SSH key')),
          last_used: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          uuid: v.pipe(v.string(), v.description("The SSH key's immutable ID.")),
        }),
      ),
      v.description('Base type for representing SSH public keys.'),
    ),
  ]),
  v.metadata({ ref: 'ssh_key' }),
)

export type SshKey = v.InferOutput<typeof SshKeySchema>

export const SshAccountKeySchema = v.pipe(
  v.intersect([
    SshKeySchema,
    v.pipe(
      v.partial(v.looseObject({ owner: AccountSchema })),
      v.description('Represents an SSH public key for a user.'),
    ),
  ]),
  v.metadata({ ref: 'ssh_account_key' }),
)

export type SshAccountKey = v.InferOutput<typeof SshAccountKeySchema>

export const PaginatedSshUserKeysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(SshAccountKeySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of SSH keys.'),
  ),
  v.metadata({ ref: 'paginated_ssh_user_keys' }),
)

export type PaginatedSshUserKeys = v.InferOutput<typeof PaginatedSshUserKeysSchema>

export const TagSchema = v.pipe(
  v.intersect([
    RefSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date that the tag was created, if available'),
          ),
          message: v.pipe(
            v.string(),
            v.description('The message associated with the tag, if available.'),
          ),
          tagger: AuthorSchema,
        }),
      ),
      v.description('A tag object, representing a tag in a repository.'),
    ),
  ]),
  v.metadata({ ref: 'tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const PaginatedTagsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(TagSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of tags.'),
  ),
  v.metadata({ ref: 'paginated_tags' }),
)

export type PaginatedTags = v.InferOutput<typeof PaginatedTagsSchema>

export const TreeentrySchema = v.pipe(
  v.pipe(
    v.looseObject({
      commit: v.optional(CommitSchema),
      path: v.optional(v.pipe(v.string(), v.description('The path in the repository'))),
      type: v.string(),
    }),
    v.description(
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
    ),
  ),
  v.metadata({ ref: 'treeentry' }),
)

export type Treeentry = v.InferOutput<typeof TreeentrySchema>

export const PaginatedTreeentriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(TreeentrySchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of commit_file and/or commit_directory objects.'),
  ),
  v.metadata({ ref: 'paginated_treeentries' }),
)

export type PaginatedTreeentries = v.InferOutput<typeof PaginatedTreeentriesSchema>

export const PaginatedVersionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(VersionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of issue tracker versions.'),
  ),
  v.metadata({ ref: 'paginated_versions' }),
)

export type PaginatedVersions = v.InferOutput<typeof PaginatedVersionsSchema>

export const WebhookSubscriptionSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          active: v.boolean(),
          created_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description('A user-defined description of the webhook.'),
          ),
          events: v.pipe(
            v.pipe(
              v.array(
                v.picklist([
                  'pullrequest:changes_request_created',
                  'pullrequest:rejected',
                  'issue:updated',
                  'pullrequest:unapproved',
                  'pullrequest:comment_deleted',
                  'repo:commit_status_updated',
                  'pullrequest:changes_request_removed',
                  'pullrequest:comment_created',
                  'repo:transfer',
                  'pullrequest:fulfilled',
                  'repo:commit_comment_created',
                  'issue:comment_created',
                  'project:updated',
                  'pullrequest:comment_updated',
                  'repo:created',
                  'repo:fork',
                  'repo:updated',
                  'repo:push',
                  'pullrequest:approved',
                  'repo:deleted',
                  'repo:commit_status_created',
                  'repo:imported',
                  'issue:created',
                  'pullrequest:updated',
                  'pullrequest:created',
                ]),
              ),
              v.minLength(1),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The events this webhook is subscribed to.'),
          ),
          subject: ObjectSchema,
          subject_type: v.pipe(
            v.picklist(['repository', 'workspace']),
            v.description(
              'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
            ),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL events get delivered to.'),
          ),
          uuid: v.pipe(v.string(), v.description("The webhook's id")),
        }),
      ),
      v.description('A Webhook subscription.'),
    ),
  ]),
  v.metadata({ ref: 'webhook_subscription' }),
)

export type WebhookSubscription = v.InferOutput<typeof WebhookSubscriptionSchema>

export const PaginatedWebhookSubscriptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(WebhookSubscriptionSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of webhook subscriptions'),
  ),
  v.metadata({ ref: 'paginated_webhook_subscriptions' }),
)

export type PaginatedWebhookSubscriptions = v.InferOutput<
  typeof PaginatedWebhookSubscriptionsSchema
>

export const WorkspaceMembershipSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          links: v.partial(
            v.strictObject({
              self: v.pipe(
                v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
                v.description('A link to a resource related to this object.'),
              ),
            }),
          ),
          user: AccountSchema,
          workspace: WorkspaceSchema,
        }),
      ),
      v.description('A Bitbucket workspace membership.\n            Links a user to a workspace.'),
    ),
  ]),
  v.metadata({ ref: 'workspace_membership' }),
)

export type WorkspaceMembership = v.InferOutput<typeof WorkspaceMembershipSchema>

export const PaginatedWorkspaceMembershipsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(WorkspaceMembershipSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of workspace memberships.'),
  ),
  v.metadata({ ref: 'paginated_workspace_memberships' }),
)

export type PaginatedWorkspaceMemberships = v.InferOutput<
  typeof PaginatedWorkspaceMembershipsSchema
>

export const PaginatedWorkspacesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        next: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        page: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Page number of the current results. This is an optional element that is not provided in all responses.',
          ),
        ),
        pagelen: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
          ),
        ),
        previous: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
          ),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
          ),
        ),
        values: v.pipe(
          v.array(WorkspaceSchema),
          v.minLength(0),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    v.description('A paginated list of workspaces.'),
  ),
  v.metadata({ ref: 'paginated_workspaces' }),
)

export type PaginatedWorkspaces = v.InferOutput<typeof PaginatedWorkspacesSchema>

export const PipelineBuildNumberSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          next: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The next number that will be used as build number.'),
          ),
        }),
      ),
      v.description('A Pipelines build number.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_build_number' }),
)

export type PipelineBuildNumber = v.InferOutput<typeof PipelineBuildNumberSchema>

export const PipelineCacheContentUriSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The uri for pipeline cache content.'),
        ),
      }),
    ),
    v.description('A representation of the location of pipeline cache content.'),
  ),
  v.metadata({ ref: 'pipeline_cache_content_uri' }),
)

export type PipelineCacheContentUri = v.InferOutput<typeof PipelineCacheContentUriSchema>

export const PipelineCommitTargetSchema = v.pipe(
  v.intersect([
    PipelineTargetSchema,
    v.pipe(
      v.partial(v.looseObject({ commit: CommitSchema, selector: PipelineSelectorSchema })),
      v.description('A Bitbucket Pipelines commit target.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_commit_target' }),
)

export type PipelineCommitTarget = v.InferOutput<typeof PipelineCommitTargetSchema>

export const PipelineErrorSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          key: v.pipe(v.string(), v.description('The error key.')),
          message: v.pipe(v.string(), v.description('The error message.')),
        }),
      ),
      v.description('An error causing a pipeline failure.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_error' }),
)

export type PipelineError = v.InferOutput<typeof PipelineErrorSchema>

export const PipelineRefTargetSchema = v.pipe(
  v.intersect([
    PipelineTargetSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          commit: CommitSchema,
          ref_name: v.pipe(v.string(), v.description('The name of the reference.')),
          ref_type: v.pipe(
            v.picklist(['branch', 'tag', 'named_branch', 'bookmark']),
            v.description('The type of reference (branch/tag).'),
          ),
          selector: PipelineSelectorSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines reference target.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_ref_target' }),
)

export type PipelineRefTarget = v.InferOutput<typeof PipelineRefTargetSchema>

export const PipelineScheduleExecutionErroredSchema = v.pipe(
  v.intersect([
    PipelineScheduleExecutionSchema,
    v.pipe(
      v.partial(v.looseObject({ error: PipelineErrorSchema })),
      v.description('A Pipelines schedule execution that failed to be executed.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_schedule_execution_errored' }),
)

export type PipelineScheduleExecutionErrored = v.InferOutput<
  typeof PipelineScheduleExecutionErroredSchema
>

export const PipelineScheduleExecutionExecutedSchema = v.pipe(
  v.intersect([
    PipelineScheduleExecutionSchema,
    v.pipe(
      v.partial(v.looseObject({ pipeline: PipelineSchema })),
      v.description('A Pipelines executed schedule execution.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_schedule_execution_executed' }),
)

export type PipelineScheduleExecutionExecuted = v.InferOutput<
  typeof PipelineScheduleExecutionExecutedSchema
>

export const PipelineSshKeyPairSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          private_key: v.pipe(
            v.string(),
            v.description(
              'The SSH private key. This value will be empty when retrieving the SSH key pair.',
            ),
          ),
          public_key: v.pipe(v.string(), v.description('The SSH public key.')),
        }),
      ),
      v.description('A Pipelines SSH key pair.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_ssh_key_pair' }),
)

export type PipelineSshKeyPair = v.InferOutput<typeof PipelineSshKeyPairSchema>

export const PipelineStateCompletedResultSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(v.partial(v.looseObject({})), v.description('A result of a completed pipeline state.')),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_result' }),
)

export type PipelineStateCompletedResult = v.InferOutput<typeof PipelineStateCompletedResultSchema>

export const PipelineStateCompletedSchema = v.pipe(
  v.intersect([
    PipelineStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('COMPLETED'),
            v.description('The name of pipeline state (COMPLETED).'),
          ),
          result: PipelineStateCompletedResultSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines COMPLETED pipeline state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed' }),
)

export type PipelineStateCompleted = v.InferOutput<typeof PipelineStateCompletedSchema>

export const PipelineStateCompletedErrorSchema = v.pipe(
  v.intersect([
    PipelineStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          error: PipelineErrorSchema,
          name: v.pipe(v.literal('ERROR'), v.description('The name of the result (ERROR)')),
        }),
      ),
      v.description('A Bitbucket Pipelines ERROR pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_error' }),
)

export type PipelineStateCompletedError = v.InferOutput<typeof PipelineStateCompletedErrorSchema>

export const PipelineStateCompletedExpiredSchema = v.pipe(
  v.intersect([
    PipelineStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('EXPIRED'),
            v.description('The name of the stopped result (EXPIRED).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines EXPIRED pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_expired' }),
)

export type PipelineStateCompletedExpired = v.InferOutput<
  typeof PipelineStateCompletedExpiredSchema
>

export const PipelineStateCompletedFailedSchema = v.pipe(
  v.intersect([
    PipelineStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('FAILED'),
            v.description('The name of the failed result (FAILED).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines FAILED pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_failed' }),
)

export type PipelineStateCompletedFailed = v.InferOutput<typeof PipelineStateCompletedFailedSchema>

export const PipelineStateCompletedStoppedSchema = v.pipe(
  v.intersect([
    PipelineStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('STOPPED'),
            v.description('The name of the stopped result (STOPPED).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines STOPPED pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_stopped' }),
)

export type PipelineStateCompletedStopped = v.InferOutput<
  typeof PipelineStateCompletedStoppedSchema
>

export const PipelineStateCompletedSuccessfulSchema = v.pipe(
  v.intersect([
    PipelineStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('SUCCESSFUL'),
            v.description('The name of the successful result (SUCCESSFUL).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines SUCCESSFUL pipeline result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_completed_successful' }),
)

export type PipelineStateCompletedSuccessful = v.InferOutput<
  typeof PipelineStateCompletedSuccessfulSchema
>

export const PipelineStateInProgressStageSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('A result of an in progress pipeline state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_in_progress_stage' }),
)

export type PipelineStateInProgressStage = v.InferOutput<typeof PipelineStateInProgressStageSchema>

export const PipelineStateInProgressSchema = v.pipe(
  v.intersect([
    PipelineStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('IN_PROGRESS'),
            v.description('The name of pipeline state (IN_PROGRESS).'),
          ),
          stage: PipelineStateInProgressStageSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines IN_PROGRESS pipeline state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_in_progress' }),
)

export type PipelineStateInProgress = v.InferOutput<typeof PipelineStateInProgressSchema>

export const PipelineStateInProgressPausedSchema = v.pipe(
  v.intersect([
    PipelineStateInProgressStageSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('PAUSED'), v.description('The name of the stage (PAUSED)')),
        }),
      ),
      v.description('A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_in_progress_paused' }),
)

export type PipelineStateInProgressPaused = v.InferOutput<
  typeof PipelineStateInProgressPausedSchema
>

export const PipelineStateInProgressRunningSchema = v.pipe(
  v.intersect([
    PipelineStateInProgressStageSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('RUNNING'), v.description('The name of the stage (RUNNING)')),
        }),
      ),
      v.description('A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_in_progress_running' }),
)

export type PipelineStateInProgressRunning = v.InferOutput<
  typeof PipelineStateInProgressRunningSchema
>

export const PipelineStatePendingSchema = v.pipe(
  v.intersect([
    PipelineStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('PENDING'),
            v.description('The name of pipeline state (PENDING).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines PENDING pipeline state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_state_pending' }),
)

export type PipelineStatePending = v.InferOutput<typeof PipelineStatePendingSchema>

export const PipelineStepErrorSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          key: v.pipe(v.string(), v.description('The error key.')),
          message: v.pipe(v.string(), v.description('The error message.')),
        }),
      ),
      v.description('An error causing a step failure.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_error' }),
)

export type PipelineStepError = v.InferOutput<typeof PipelineStepErrorSchema>

export const PipelineStepStateCompletedResultSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(v.looseObject({})),
      v.description('A result of a completed pipeline step state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_result' }),
)

export type PipelineStepStateCompletedResult = v.InferOutput<
  typeof PipelineStepStateCompletedResultSchema
>

export const PipelineStepStateCompletedSchema = v.pipe(
  v.intersect([
    PipelineStepStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('COMPLETED'),
            v.description('The name of pipeline step state (COMPLETED).'),
          ),
          result: PipelineStepStateCompletedResultSchema,
        }),
      ),
      v.description('A Bitbucket Pipelines COMPLETED pipeline step state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed' }),
)

export type PipelineStepStateCompleted = v.InferOutput<typeof PipelineStepStateCompletedSchema>

export const PipelineStepStateCompletedErrorSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          error: PipelineStepErrorSchema,
          name: v.pipe(v.literal('ERROR'), v.description('The name of the result (ERROR)')),
        }),
      ),
      v.description('A Bitbucket Pipelines ERROR pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_error' }),
)

export type PipelineStepStateCompletedError = v.InferOutput<
  typeof PipelineStepStateCompletedErrorSchema
>

export const PipelineStepStateCompletedExpiredSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('EXPIRED'), v.description('The name of the result (EXPIRED)')),
        }),
      ),
      v.description('A Bitbucket Pipelines EXPIRED pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_expired' }),
)

export type PipelineStepStateCompletedExpired = v.InferOutput<
  typeof PipelineStepStateCompletedExpiredSchema
>

export const PipelineStepStateCompletedFailedSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('FAILED'), v.description('The name of the result (FAILED)')),
        }),
      ),
      v.description('A Bitbucket Pipelines FAILED pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_failed' }),
)

export type PipelineStepStateCompletedFailed = v.InferOutput<
  typeof PipelineStepStateCompletedFailedSchema
>

export const PipelineStepStateCompletedNotRunSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('NOT_RUN'), v.description('The name of the result (NOT_RUN)')),
        }),
      ),
      v.description('A Bitbucket Pipelines NOT_RUN pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_not_run' }),
)

export type PipelineStepStateCompletedNotRun = v.InferOutput<
  typeof PipelineStepStateCompletedNotRunSchema
>

export const PipelineStepStateCompletedStoppedSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(v.literal('STOPPED'), v.description('The name of the result (STOPPED)')),
        }),
      ),
      v.description('A Bitbucket Pipelines STOPPED pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_stopped' }),
)

export type PipelineStepStateCompletedStopped = v.InferOutput<
  typeof PipelineStepStateCompletedStoppedSchema
>

export const PipelineStepStateCompletedSuccessfulSchema = v.pipe(
  v.intersect([
    PipelineStepStateCompletedResultSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('SUCCESSFUL'),
            v.description('The name of the result (SUCCESSFUL)'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines SUCCESSFUL pipeline step result.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_completed_successful' }),
)

export type PipelineStepStateCompletedSuccessful = v.InferOutput<
  typeof PipelineStepStateCompletedSuccessfulSchema
>

export const PipelineStepStateInProgressSchema = v.pipe(
  v.intersect([
    PipelineStepStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('IN_PROGRESS'),
            v.description('The name of pipeline step state (IN_PROGRESS).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines IN_PROGRESS pipeline step state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_in_progress' }),
)

export type PipelineStepStateInProgress = v.InferOutput<typeof PipelineStepStateInProgressSchema>

export const PipelineStepStatePendingSchema = v.pipe(
  v.intersect([
    PipelineStepStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('PENDING'),
            v.description('The name of pipeline step state (PENDING).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines PENDING pipeline step state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_pending' }),
)

export type PipelineStepStatePending = v.InferOutput<typeof PipelineStepStatePendingSchema>

export const PipelineStepStateReadySchema = v.pipe(
  v.intersect([
    PipelineStepStateSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          name: v.pipe(
            v.literal('READY'),
            v.description('The name of pipeline step state (READY).'),
          ),
        }),
      ),
      v.description('A Bitbucket Pipelines READY pipeline step state.'),
    ),
  ]),
  v.metadata({ ref: 'pipeline_step_state_ready' }),
)

export type PipelineStepStateReady = v.InferOutput<typeof PipelineStepStateReadySchema>

export const PipelineTriggerManualSchema = v.pipe(
  v.intersect([
    PipelineTriggerSchema,
    v.pipe(v.partial(v.looseObject({})), v.description('A Bitbucket Pipelines MANUAL trigger.')),
  ]),
  v.metadata({ ref: 'pipeline_trigger_manual' }),
)

export type PipelineTriggerManual = v.InferOutput<typeof PipelineTriggerManualSchema>

export const PipelineTriggerPushSchema = v.pipe(
  v.intersect([
    PipelineTriggerSchema,
    v.pipe(v.partial(v.looseObject({})), v.description('A Bitbucket Pipelines PUSH trigger.')),
  ]),
  v.metadata({ ref: 'pipeline_trigger_push' }),
)

export type PipelineTriggerPush = v.InferOutput<typeof PipelineTriggerPushSchema>

export const PipelinesConfigSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          enabled: v.pipe(
            v.boolean(),
            v.description('Whether Pipelines is enabled for the repository.'),
          ),
          repository: RepositorySchema,
        }),
      ),
      v.description('The Pipelines configuration for a repository.'),
    ),
  ]),
  v.metadata({ ref: 'pipelines_config' }),
)

export type PipelinesConfig = v.InferOutput<typeof PipelinesConfigSchema>

export const PipelinesDdevPipelineStepSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.any(),
      v.description(
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
      ),
    ),
  ]),
  v.metadata({ ref: 'pipelines_ddev_pipeline_step' }),
)

export type PipelinesDdevPipelineStep = v.InferOutput<typeof PipelinesDdevPipelineStepSchema>

export const PipelinesStgWestPipelineStepSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.any(),
      v.description(
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
      ),
    ),
  ]),
  v.metadata({ ref: 'pipelines_stg_west_pipeline_step' }),
)

export type PipelinesStgWestPipelineStep = v.InferOutput<typeof PipelinesStgWestPipelineStepSchema>

export const ProjectBranchingModelSchema = v.pipe(
  v.intersect([
    ObjectSchema,
    v.pipe(
      v.partial(
        v.looseObject({
          branch_types: v.pipe(
            v.pipe(
              v.array(
                v.strictObject({
                  kind: v.pipe(
                    v.picklist(['feature', 'bugfix', 'release', 'hotfix']),
                    v.description('The kind of branch.'),
                  ),
                  prefix: v.pipe(
                    v.string(),
                    v.description(
                      'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                    ),
                  ),
                }),
              ),
              v.minLength(0),
              v.maxLength(4),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('The active branch types.'),
          ),
          development: v.strictObject({
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
          production: v.strictObject({
            name: v.pipe(
              v.string(),
              v.description(
                'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
              ),
            ),
            use_mainbranch: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              ),
            ),
          }),
        }),
      ),
      v.description("A project's branching model"),
    ),
  ]),
  v.metadata({ ref: 'project_branching_model' }),
)

export type ProjectBranchingModel = v.InferOutput<typeof ProjectBranchingModelSchema>

export const PullrequestMergeParametersSchema = v.pipe(
  v.pipe(
    v.looseObject({
      close_source_branch: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
          ),
        ),
      ),
      merge_strategy: v.pipe(
        v.optional(v.picklist(['merge_commit', 'squash', 'fast_forward']), 'merge_commit'),
        v.description('The merge strategy that will be used to merge the pull request.'),
      ),
      message: v.optional(
        v.pipe(
          v.string(),
          v.description('The commit message that will be used on the resulting commit.'),
        ),
      ),
      type: v.string(),
    }),
    v.description('The metadata that describes a pull request merge.'),
  ),
  v.metadata({ ref: 'pullrequest_merge_parameters' }),
)

export type PullrequestMergeParameters = v.InferOutput<typeof PullrequestMergeParametersSchema>

export const RepositoryInheritanceStateSchema = v.pipe(
  v.pipe(
    v.looseObject({ override_settings: v.optional(v.object({})), type: v.string() }),
    v.description("A json object representing the repository's inheritance state values"),
  ),
  v.metadata({ ref: 'repository_inheritance_state' }),
)

export type RepositoryInheritanceState = v.InferOutput<typeof RepositoryInheritanceStateSchema>

export const SearchSegmentSchema = v.pipe(
  v.partial(
    v.object({
      match: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      text: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'search_segment' }),
)

export type SearchSegment = v.InferOutput<typeof SearchSegmentSchema>

export const SearchLineSchema = v.pipe(
  v.partial(
    v.object({
      line: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      segments: v.pipe(v.array(SearchSegmentSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'search_line' }),
)

export type SearchLine = v.InferOutput<typeof SearchLineSchema>

export const SearchContentMatchSchema = v.pipe(
  v.partial(v.object({ lines: v.pipe(v.array(SearchLineSchema), v.metadata({ readOnly: true })) })),
  v.metadata({ ref: 'search_content_match' }),
)

export type SearchContentMatch = v.InferOutput<typeof SearchContentMatchSchema>

export const SearchCodeSearchResultSchema = v.pipe(
  v.partial(
    v.object({
      content_match_count: v.pipe(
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
        v.metadata({ readOnly: true }),
      ),
      content_matches: v.pipe(v.array(SearchContentMatchSchema), v.metadata({ readOnly: true })),
      file: CommitFileSchema,
      path_matches: v.pipe(v.array(SearchSegmentSchema), v.metadata({ readOnly: true })),
      type: v.pipe(v.string(), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'search_code_search_result' }),
)

export type SearchCodeSearchResult = v.InferOutput<typeof SearchCodeSearchResultSchema>

export const SearchResultPageSchema = v.pipe(
  v.partial(
    v.object({
      next: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      page: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      pagelen: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ readOnly: true }),
      ),
      previous: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      query_substituted: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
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
        v.metadata({ readOnly: true }),
      ),
      values: v.pipe(v.array(SearchCodeSearchResultSchema), v.metadata({ readOnly: true })),
    }),
  ),
  v.metadata({ ref: 'search_result_page' }),
)

export type SearchResultPage = v.InferOutput<typeof SearchResultPageSchema>

export const StgWestReportSchema = v.pipe(
  v.intersect([ObjectSchema, v.pipe(v.any(), v.description('A report for a commit.'))]),
  v.metadata({ ref: 'stg_west_report' }),
)

export type StgWestReport = v.InferOutput<typeof StgWestReportSchema>

export const SubjectTypesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        repository: v.partial(
          v.strictObject({
            events: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
        workspace: v.partial(
          v.strictObject({
            events: v.pipe(
              v.partial(v.strictObject({ href: v.pipe(v.string(), v.url()), name: v.string() })),
              v.description('A link to a resource related to this object.'),
            ),
          }),
        ),
      }),
    ),
    v.description(
      'The mapping of resource/subject types pointing to their individual event types.',
    ),
  ),
  v.metadata({ ref: 'subject_types' }),
)

export type SubjectTypes = v.InferOutput<typeof SubjectTypesSchema>

export const ApiKeySecurityScheme = {
  description:
    "API Keys can be used as Basic HTTP Authentication credentials and provide a substitute for the account's actual username and password. API Keys are only available to team accounts and there is only 1 key per account. API Keys do not support scopes and have therefore access to all contents of the account.",
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const BasicSecurityScheme = {
  description:
    'Basic HTTP Authentication as per [RFC-2617](https://tools.ietf.org/html/rfc2617) (Digest not supported). Note that Basic Auth is available only with username and app password as credentials.',
  scheme: 'basic',
  type: 'http',
}
export const Oauth2SecurityScheme = {
  description: 'OAuth 2 as per [RFC-6749](https://tools.ietf.org/html/rfc6749).',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://bitbucket.org/site/oauth2/authorize',
      scopes: {
        account: 'Read your account information',
        'account:write': 'Read and modify your account information',
        email: "Read your account's primary email address",
        issue: "Read your repositories' issues",
        'issue:write': "Read and modify your repositories' issues",
        pipeline: "Access your repositories' build pipelines",
        'pipeline:variable':
          "Access your repositories' build pipelines and configure their variables",
        'pipeline:write': "Access and rerun your repositories' build pipelines",
        project:
          "Read your workspace's project settings and read repositories contained within your workspace's projects",
        'project:admin': 'Read and modify settings for projects in your workspace',
        pullrequest: 'Read your repositories and their pull requests',
        'pullrequest:write': 'Read and modify your repositories and their pull requests',
        repository: 'Read your repositories',
        'repository:admin': 'Administer your repositories',
        'repository:delete': 'Delete your repositories',
        'repository:write': 'Read and modify your repositories',
        runner: "Access your workspaces/repositories' runners",
        'runner:write': "Access and edit your workspaces/repositories' runners",
        snippet: 'Read your snippets',
        'snippet:write': 'Read and modify your snippets',
        team: 'Read your team membership information',
        'team:write': 'Read and modify your team membership information',
        webhook: "Read and modify your repositories' webhooks",
        wiki: "Read and modify your repositories' wikis",
      },
      tokenUrl: 'https://bitbucket.org/site/oauth2/access_token',
    },
  },
  type: 'oauth2',
}

export const ApplicationPropertyRequestBody = {
  content: { 'application/json': { schema: resolver(ApplicationPropertySchema) } },
  description: 'The application property to create or update.',
  required: true,
}
export const PipelineVariableRequestBody = {
  content: { 'application/json': { schema: resolver(PipelineVariableSchema) } },
  description: 'The updated variable.',
  required: true,
}
export const PipelineVariable2RequestBody = {
  content: { 'application/json': { schema: resolver(PipelineVariableSchema) } },
  description: 'The variable to create.',
}
export const ProjectRequestBody = {
  content: { 'application/json': { schema: resolver(ProjectSchema) } },
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: resolver(SnippetSchema) } },
  description: 'The new snippet object.',
  required: true,
}
