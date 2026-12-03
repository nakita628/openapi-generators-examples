import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ObjectSchema = z
  .looseObject({ type: z.string() })
  .meta({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })

export type Object = z.infer<typeof ObjectSchema>

export const LinkSchema = z
  .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
  .meta({ description: 'A link to a resource related to this object.' })

export type Link = z.infer<typeof LinkSchema>

export const AccountLinksSchema = z
  .looseObject({ avatar: LinkSchema.exactOptional() })
  .meta({ description: 'Links related to an Account.' })

export type AccountLinks = z.infer<typeof AccountLinksSchema>

export const AccountSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      created_on: z.iso.datetime({ offset: true }).exactOptional(),
      display_name: z.string().exactOptional(),
      links: AccountLinksSchema.exactOptional(),
      username: z
        .string()
        .regex(/^[a-zA-Z0-9_\-]+$/)
        .exactOptional(),
      uuid: z.string().exactOptional(),
    })
    .meta({ description: 'An account object.' }),
)

export type Account = z.infer<typeof AccountSchema>

export const AppUserSchema = z.intersection(
  AccountSchema,
  z
    .looseObject({
      account_id: z
        .string()
        .meta({ description: "The user's Atlassian account ID." })
        .exactOptional(),
      account_status: z
        .string()
        .meta({
          description:
            'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
        })
        .exactOptional(),
      kind: z.string().meta({ description: 'The kind of App User.' }).exactOptional(),
    })
    .meta({ description: 'An app user object.' }),
)

export type AppUser = z.infer<typeof AppUserSchema>

export const ApplicationPropertySchema = z
  .looseObject({ _attributes: z.array(z.enum(['public', 'read_only'])).exactOptional() })
  .meta({
    description:
      'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
  })

export type ApplicationProperty = z.infer<typeof ApplicationPropertySchema>

export const AuthorSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      raw: z
        .string()
        .meta({
          description:
            'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
        })
        .exactOptional(),
      user: AccountSchema.exactOptional(),
    })
    .meta({ description: 'The author of a change in a repository' }),
)

export type Author = z.infer<typeof AuthorSchema>

type BaseCommitType = z.infer<typeof ObjectSchema> & {
  author?: z.infer<typeof AuthorSchema>
  date?: string
  hash?: string
  message?: string
  parents?: BaseCommitType[]
  summary?: { html?: string; markup?: 'markdown' | 'creole' | 'plaintext'; raw?: string }
}

export const BaseCommitSchema: z.ZodType<BaseCommitType> = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      author: AuthorSchema.exactOptional(),
      date: z.iso.datetime({ offset: true }).exactOptional(),
      hash: z
        .string()
        .regex(/[0-9a-f]{7,}?/)
        .exactOptional(),
      message: z.string().exactOptional(),
      parents: z
        .array(z.lazy(() => BaseCommitSchema))
        .min(0)
        .exactOptional(),
      summary: z
        .strictObject({
          html: z
            .string()
            .meta({ description: "The user's content rendered as HTML." })
            .exactOptional(),
          markup: z
            .enum(['markdown', 'creole', 'plaintext'])
            .meta({
              description: 'The type of markup language the raw content is to be interpreted in.',
            })
            .exactOptional(),
          raw: z
            .string()
            .meta({ description: 'The text as it was typed by a user.' })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({ description: 'The common base type for both repository and snippet commits.' }),
)

export type BaseCommit = z.infer<typeof BaseCommitSchema>

export const ParticipantSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      approved: z.boolean().exactOptional(),
      participated_on: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
        })
        .exactOptional(),
      role: z.enum(['PARTICIPANT', 'REVIEWER']).exactOptional(),
      state: z
        .union([z.literal('approved'), z.literal('changes_requested'), z.literal(null)])
        .exactOptional(),
      user: AccountSchema.exactOptional(),
    })
    .meta({
      description: "Object describing a user's role on resources like commits or pull requests.",
    }),
)

export type Participant = z.infer<typeof ParticipantSchema>

export const TeamLinksSchema = z.intersection(
  AccountLinksSchema,
  z
    .looseObject({
      html: LinkSchema.exactOptional(),
      members: LinkSchema.exactOptional(),
      projects: LinkSchema.exactOptional(),
      repositories: LinkSchema.exactOptional(),
      self: LinkSchema.exactOptional(),
    })
    .meta({ description: 'Links related to a Team.' }),
)

export type TeamLinks = z.infer<typeof TeamLinksSchema>

export const TeamSchema = z.intersection(
  AccountSchema,
  z.looseObject({ links: TeamLinksSchema.exactOptional() }).meta({ description: 'A team object.' }),
)

export type Team = z.infer<typeof TeamSchema>

export const ProjectSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      created_on: z.iso.datetime({ offset: true }).exactOptional(),
      description: z.string().exactOptional(),
      has_publicly_visible_repos: z
        .boolean()
        .meta({
          description:
            '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
        })
        .exactOptional(),
      is_private: z
        .boolean()
        .meta({
          description:
            '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
        })
        .exactOptional(),
      key: z.string().meta({ description: "The project's key." }).exactOptional(),
      links: z
        .strictObject({
          avatar: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          html: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the project.' }).exactOptional(),
      owner: TeamSchema.exactOptional(),
      updated_on: z.iso.datetime({ offset: true }).exactOptional(),
      uuid: z.string().meta({ description: "The project's immutable id." }).exactOptional(),
    })
    .meta({
      description:
        'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
    }),
)

export type Project = z.infer<typeof ProjectSchema>

type BranchType = z.infer<typeof RefSchema> & {
  default_merge_strategy?: string
  merge_strategies?: ('merge_commit' | 'squash' | 'fast_forward')[]
}

export const BranchSchema: z.ZodType<BranchType> = z.intersection(
  z.lazy(() => RefSchema),
  z
    .looseObject({
      default_merge_strategy: z
        .string()
        .meta({
          description: 'The default merge strategy for pull requests targeting this branch.',
        })
        .exactOptional(),
      merge_strategies: z
        .array(z.enum(['merge_commit', 'squash', 'fast_forward']))
        .meta({
          description: 'Available merge strategies for pull requests targeting this branch.',
        })
        .exactOptional(),
    })
    .meta({ description: 'A branch object, representing a branch in a repository.' }),
)

export type Branch = z.infer<typeof BranchSchema>

type RefType = {
  links?: {
    commits?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    self?: { href?: string; name?: string }
  }
  name?: string
  target?: z.infer<typeof CommitSchema>
  type: string
}

export const RefSchema: z.ZodType<RefType> = z
  .looseObject({
    links: z
      .strictObject({
        commits: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
        html: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
        self: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the ref.' }).exactOptional(),
    target: z.lazy(() => CommitSchema).exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'A ref object, representing a branch or tag in a repository.' })

export type Ref = z.infer<typeof RefSchema>

type CommitType = z.infer<typeof BaseCommitSchema> & {
  participants?: z.infer<typeof ParticipantSchema>[]
  repository?: z.infer<typeof RepositorySchema>
}

export const CommitSchema: z.ZodType<CommitType> = z.intersection(
  BaseCommitSchema,
  z
    .looseObject({
      participants: z.array(ParticipantSchema).min(0).exactOptional(),
      repository: z.lazy(() => RepositorySchema).exactOptional(),
    })
    .meta({ description: 'A repository commit object.' }),
)

export type Commit = z.infer<typeof CommitSchema>

type RepositoryType = z.infer<typeof ObjectSchema> & {
  created_on?: string
  description?: string
  fork_policy?: 'allow_forks' | 'no_public_forks' | 'no_forks'
  full_name?: string
  has_issues?: boolean
  has_wiki?: boolean
  is_private?: boolean
  language?: string
  links?: {
    avatar?: { href?: string; name?: string }
    clone?: { href?: string; name?: string }[]
    commits?: { href?: string; name?: string }
    downloads?: { href?: string; name?: string }
    forks?: { href?: string; name?: string }
    hooks?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    pullrequests?: { href?: string; name?: string }
    self?: { href?: string; name?: string }
    watchers?: { href?: string; name?: string }
  }
  mainbranch?: z.infer<typeof BranchSchema>
  name?: string
  owner?: z.infer<typeof AccountSchema>
  parent?: RepositoryType
  project?: z.infer<typeof ProjectSchema>
  scm?: 'git'
  size?: number
  updated_on?: string
  uuid?: string
}

export const RepositorySchema: z.ZodType<RepositoryType> = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      created_on: z.iso.datetime({ offset: true }).exactOptional(),
      description: z.string().exactOptional(),
      fork_policy: z
        .enum(['allow_forks', 'no_public_forks', 'no_forks'])
        .meta({
          description:
            '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
        })
        .exactOptional(),
      full_name: z
        .string()
        .meta({
          description:
            'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
        })
        .exactOptional(),
      has_issues: z.boolean().exactOptional(),
      has_wiki: z.boolean().exactOptional(),
      is_private: z.boolean().exactOptional(),
      language: z.string().exactOptional(),
      links: z
        .strictObject({
          avatar: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          clone: z
            .array(
              z
                .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
                .meta({ description: 'A link to a resource related to this object.' }),
            )
            .exactOptional(),
          commits: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          downloads: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          forks: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          hooks: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          html: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          pullrequests: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          watchers: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      mainbranch: z.lazy(() => BranchSchema).exactOptional(),
      name: z.string().exactOptional(),
      owner: AccountSchema.exactOptional(),
      parent: z.lazy(() => RepositorySchema).exactOptional(),
      project: ProjectSchema.exactOptional(),
      scm: z.literal('git').exactOptional(),
      size: z.int().exactOptional(),
      updated_on: z.iso.datetime({ offset: true }).exactOptional(),
      uuid: z
        .string()
        .meta({
          description:
            "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
        })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket repository.' }),
)

export type Repository = z.infer<typeof RepositorySchema>

export const BranchingModelSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      branch_types: z
        .array(
          z.strictObject({
            kind: z
              .enum(['feature', 'bugfix', 'release', 'hotfix'])
              .meta({ description: 'The kind of branch.' }),
            prefix: z
              .string()
              .meta({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
              }),
          }),
        )
        .min(0)
        .max(4)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'The active branch types.' })
        .exactOptional(),
      development: z
        .strictObject({
          branch: BranchSchema.exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
          use_mainbranch: z
            .boolean()
            .meta({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
        })
        .exactOptional(),
      production: z
        .strictObject({
          branch: BranchSchema.exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
          use_mainbranch: z
            .boolean()
            .meta({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
        })
        .exactOptional(),
    })
    .meta({ description: "A repository's branching model" }),
)

export type BranchingModel = z.infer<typeof BranchingModelSchema>

export const BranchingModelSettingsSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      branch_types: z
        .array(
          z.strictObject({
            enabled: z
              .boolean()
              .meta({
                description:
                  'Whether the branch type is enabled or not. A disabled branch type may contain an invalid `prefix`.',
              })
              .exactOptional(),
            kind: z
              .enum(['feature', 'bugfix', 'release', 'hotfix'])
              .meta({ description: 'The kind of the branch type.' }),
            prefix: z
              .string()
              .meta({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The `prefix` of an enabled branch type must be a valid branch prefix.Additionally, it cannot be blank, empty or `null`. The `prefix` for a disabled branch type can be empty or invalid.',
              })
              .exactOptional(),
          }),
        )
        .min(0)
        .max(4)
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      development: z
        .strictObject({
          is_valid: z
            .boolean()
            .meta({
              description:
                'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
            })
            .exactOptional(),
          use_mainbranch: z
            .boolean()
            .meta({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      links: z
        .strictObject({
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      production: z
        .strictObject({
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if branch is enabled or not.' })
            .exactOptional(),
          is_valid: z
            .boolean()
            .meta({
              description:
                'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
            })
            .exactOptional(),
          use_mainbranch: z
            .boolean()
            .meta({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({ description: "A repository's branching model settings" }),
)

export type BranchingModelSettings = z.infer<typeof BranchingModelSettingsSchema>

export const WorkspaceSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      created_on: z.iso.datetime({ offset: true }).exactOptional(),
      is_private: z
        .boolean()
        .meta({
          description:
            'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
        })
        .exactOptional(),
      links: z
        .strictObject({
          avatar: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          html: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          members: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          owners: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          projects: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          repositories: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          snippets: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the workspace.' }).exactOptional(),
      slug: z
        .string()
        .meta({ description: 'The short label that identifies this workspace.' })
        .exactOptional(),
      updated_on: z.iso.datetime({ offset: true }).exactOptional(),
      uuid: z.string().meta({ description: "The workspace's immutable id." }).exactOptional(),
    })
    .meta({
      description:
        'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
    }),
)

export type Workspace = z.infer<typeof WorkspaceSchema>

export const GroupSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      full_slug: z
        .string()
        .meta({
          description:
            "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
        })
        .exactOptional(),
      links: z
        .strictObject({
          html: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      name: z.string().exactOptional(),
      owner: AccountSchema.exactOptional(),
      slug: z
        .string()
        .meta({
          description:
            'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
        })
        .exactOptional(),
      workspace: WorkspaceSchema.exactOptional(),
    })
    .meta({ description: 'A group object' }),
)

export type Group = z.infer<typeof GroupSchema>

export const BranchrestrictionSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      groups: z.array(GroupSchema).min(0).exactOptional(),
      users: z.array(AccountSchema).min(0).exactOptional(),
    })
    .meta({ description: 'A branch restriction rule.' }),
)

export type Branchrestriction = z.infer<typeof BranchrestrictionSchema>

type CommentType = z.infer<typeof ObjectSchema> & {
  content?: { html?: string; markup?: 'markdown' | 'creole' | 'plaintext'; raw?: string }
  created_on?: string
  deleted?: boolean
  id?: number
  inline?: { from?: number; path: string; to?: number }
  links?: {
    code?: { href?: string; name?: string }
    html?: { href?: string; name?: string }
    self?: { href?: string; name?: string }
  }
  parent?: CommentType
  updated_on?: string
  user?: z.infer<typeof AccountSchema>
}

export const CommentSchema: z.ZodType<CommentType> = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      content: z
        .strictObject({
          html: z
            .string()
            .meta({ description: "The user's content rendered as HTML." })
            .exactOptional(),
          markup: z
            .enum(['markdown', 'creole', 'plaintext'])
            .meta({
              description: 'The type of markup language the raw content is to be interpreted in.',
            })
            .exactOptional(),
          raw: z
            .string()
            .meta({ description: 'The text as it was typed by a user.' })
            .exactOptional(),
        })
        .exactOptional(),
      created_on: z.iso.datetime({ offset: true }).exactOptional(),
      deleted: z.boolean().exactOptional(),
      id: z.int().exactOptional(),
      inline: z
        .strictObject({
          from: z
            .int()
            .min(1)
            .meta({ description: "The comment's anchor line in the old version of the file." })
            .exactOptional(),
          path: z
            .string()
            .meta({ description: 'The path of the file this comment is anchored to.' }),
          to: z
            .int()
            .min(1)
            .meta({
              description:
                "The comment's anchor line in the new version of the file. If the 'from' line is also provided, this value will be removed.",
            })
            .exactOptional(),
        })
        .exactOptional(),
      links: z
        .strictObject({
          code: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          html: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      parent: z.lazy(() => CommentSchema).exactOptional(),
      updated_on: z.iso.datetime({ offset: true }).exactOptional(),
      user: AccountSchema.exactOptional(),
    })
    .meta({
      description:
        'The base type for all comments. This type should be considered abstract. Each of the "commentable" resources defines its own subtypes (e.g. `issue_comment`).',
    }),
)

export type Comment = z.infer<typeof CommentSchema>

export const CommitCommentSchema = z.intersection(
  CommentSchema,
  z
    .looseObject({ commit: CommitSchema.exactOptional() })
    .meta({ description: 'A commit comment.' }),
)

export type CommitComment = z.infer<typeof CommitCommentSchema>

export const CommitFileSchema = z
  .looseObject({
    attributes: z.enum(['link', 'executable', 'subrepository', 'binary', 'lfs']).exactOptional(),
    commit: CommitSchema.exactOptional(),
    escaped_path: z
      .string()
      .meta({
        description:
          'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
      })
      .exactOptional(),
    path: z.string().meta({ description: 'The path in the repository' }).exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'A file object, representing a file at a commit in a repository' })

export type CommitFile = z.infer<typeof CommitFileSchema>

export const CommitstatusSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      created_on: z.iso.datetime({ offset: true }).exactOptional(),
      description: z
        .string()
        .meta({ description: 'A description of the build (e.g. "Unit tests in Bamboo")' })
        .exactOptional(),
      key: z
        .string()
        .meta({
          description:
            'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
        })
        .exactOptional(),
      links: z
        .strictObject({
          commit: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'An identifier for the build itself, e.g. BB-DEPLOY-1' })
        .exactOptional(),
      refname: z
        .string()
        .meta({
          description:
            '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
        })
        .exactOptional(),
      state: z
        .enum(['INPROGRESS', 'SUCCESSFUL', 'STOPPED', 'FAILED'])
        .meta({ description: 'Provides some indication of the status of this commit' })
        .exactOptional(),
      updated_on: z.iso.datetime({ offset: true }).exactOptional(),
      url: z
        .string()
        .meta({
          description:
            'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
        })
        .exactOptional(),
      uuid: z.string().meta({ description: "The commit status' id." }).exactOptional(),
    })
    .meta({ description: 'A commit status object.' }),
)

export type Commitstatus = z.infer<typeof CommitstatusSchema>

export const ComponentSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      id: z.int().exactOptional(),
      links: z
        .strictObject({
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      name: z.string().exactOptional(),
    })
    .meta({ description: "A component as defined in a repository's issue tracker." }),
)

export type Component = z.infer<typeof ComponentSchema>

export const DdevReportSchema = z.intersection(
  ObjectSchema,
  z.any().meta({ description: 'A report for a commit.' }),
)

export type DdevReport = z.infer<typeof DdevReportSchema>

export const UserLinksSchema = z.intersection(
  AccountLinksSchema,
  z
    .looseObject({
      html: LinkSchema.exactOptional(),
      repositories: LinkSchema.exactOptional(),
      self: LinkSchema.exactOptional(),
    })
    .meta({ description: 'Links related to a User.' }),
)

export type UserLinks = z.infer<typeof UserLinksSchema>

export const UserSchema = z.intersection(
  AccountSchema,
  z
    .looseObject({
      account_id: z
        .string()
        .meta({ description: "The user's Atlassian account ID." })
        .exactOptional(),
      account_status: z
        .string()
        .meta({
          description:
            'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
        })
        .exactOptional(),
      has_2fa_enabled: z.boolean().exactOptional(),
      is_staff: z.boolean().exactOptional(),
      links: UserLinksSchema.exactOptional(),
      nickname: z
        .string()
        .meta({
          description:
            'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
        })
        .exactOptional(),
      website: z.string().exactOptional(),
    })
    .meta({ description: 'A user object.' }),
)

export type User = z.infer<typeof UserSchema>

export const DefaultReviewerAndTypeSchema = z
  .looseObject({
    reviewer_type: z.string().exactOptional(),
    type: z.string(),
    user: UserSchema.exactOptional(),
  })
  .meta({
    description: 'Object containing a user that is a default reviewer and the type of reviewer',
  })

export type DefaultReviewerAndType = z.infer<typeof DefaultReviewerAndTypeSchema>

export const DeployKeySchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      added_on: z.iso.datetime({ offset: true }).exactOptional(),
      comment: z
        .string()
        .meta({ description: 'The comment parsed from the deploy key (if present)' })
        .exactOptional(),
      key: z.string().meta({ description: 'The deploy key value.' }).exactOptional(),
      label: z
        .string()
        .meta({ description: 'The user-defined label for the deploy key' })
        .exactOptional(),
      last_used: z.iso.datetime({ offset: true }).exactOptional(),
      links: z
        .strictObject({
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      owner: AccountSchema.exactOptional(),
      repository: RepositorySchema.exactOptional(),
    })
    .meta({ description: 'Represents deploy key for a repository.' }),
)

export type DeployKey = z.infer<typeof DeployKeySchema>

export const DeploymentEnvironmentSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      name: z.string().meta({ description: 'The name of the environment.' }).exactOptional(),
      uuid: z
        .string()
        .meta({ description: 'The UUID identifying the environment.' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment Environment.' }),
)

export type DeploymentEnvironment = z.infer<typeof DeploymentEnvironmentSchema>

export const DeploymentReleaseSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      commit: CommitSchema.exactOptional(),
      created_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the release was created.' })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the release.' }).exactOptional(),
      url: z
        .url()
        .meta({ description: 'Link to the pipeline that produced the release.' })
        .exactOptional(),
      uuid: z.string().meta({ description: 'The UUID identifying the release.' }).exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment Release.' }),
)

export type DeploymentRelease = z.infer<typeof DeploymentReleaseSchema>

export const DeploymentStateSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({})
    .meta({ description: 'The representation of the progress state of a deployment.' }),
)

export type DeploymentState = z.infer<typeof DeploymentStateSchema>

export const DeploymentSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      environment: DeploymentEnvironmentSchema.exactOptional(),
      release: DeploymentReleaseSchema.exactOptional(),
      state: DeploymentStateSchema.exactOptional(),
      uuid: z
        .string()
        .meta({ description: 'The UUID identifying the deployment.' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment.' }),
)

export type Deployment = z.infer<typeof DeploymentSchema>

export const DeploymentEnvironmentLockSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      environmentUuid: z
        .string()
        .meta({ description: 'The UUID identifying the environment.' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment Environment Lock.' }),
)

export type DeploymentEnvironmentLock = z.infer<typeof DeploymentEnvironmentLockSchema>

export const DeploymentStateCompletedStatusSchema = z.intersection(
  ObjectSchema,
  z.looseObject({}).meta({ description: 'The status of a completed deployment.' }),
)

export type DeploymentStateCompletedStatus = z.infer<typeof DeploymentStateCompletedStatusSchema>

export const DeploymentStateCompletedSchema = z.intersection(
  DeploymentStateSchema,
  z
    .looseObject({
      completion_date: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the deployment completed.' })
        .exactOptional(),
      deployer: AccountSchema.exactOptional(),
      name: z
        .literal('COMPLETED')
        .meta({ description: 'The name of deployment state (COMPLETED).' })
        .exactOptional(),
      start_date: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the deployment was started.' })
        .exactOptional(),
      status: DeploymentStateCompletedStatusSchema.exactOptional(),
      url: z.url().meta({ description: 'Link to the deployment result.' }).exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment COMPLETED deployment state.' }),
)

export type DeploymentStateCompleted = z.infer<typeof DeploymentStateCompletedSchema>

export const DeploymentStateCompletedStatusFailedSchema = z.intersection(
  DeploymentStateCompletedStatusSchema,
  z
    .looseObject({
      name: z
        .literal('FAILED')
        .meta({ description: 'The name of the completed deployment status (FAILED).' })
        .exactOptional(),
    })
    .meta({ description: 'A FAILED completed deployment status.' }),
)

export type DeploymentStateCompletedStatusFailed = z.infer<
  typeof DeploymentStateCompletedStatusFailedSchema
>

export const DeploymentStateCompletedStatusStoppedSchema = z.intersection(
  DeploymentStateCompletedStatusSchema,
  z
    .looseObject({
      name: z
        .literal('STOPPED')
        .meta({ description: 'The name of the completed deployment status (STOPPED).' })
        .exactOptional(),
    })
    .meta({ description: 'A STOPPED completed deployment status.' }),
)

export type DeploymentStateCompletedStatusStopped = z.infer<
  typeof DeploymentStateCompletedStatusStoppedSchema
>

export const DeploymentStateCompletedStatusSuccessfulSchema = z.intersection(
  DeploymentStateCompletedStatusSchema,
  z
    .looseObject({
      name: z
        .literal('SUCCESSFUL')
        .meta({ description: 'The name of the completed deployment status (SUCCESSFUL).' })
        .exactOptional(),
    })
    .meta({ description: 'A SUCCESSFUL completed deployment status.' }),
)

export type DeploymentStateCompletedStatusSuccessful = z.infer<
  typeof DeploymentStateCompletedStatusSuccessfulSchema
>

export const DeploymentStateInProgressSchema = z.intersection(
  DeploymentStateSchema,
  z
    .looseObject({
      deployer: AccountSchema.exactOptional(),
      name: z
        .literal('IN_PROGRESS')
        .meta({ description: 'The name of deployment state (IN_PROGRESS).' })
        .exactOptional(),
      start_date: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the deployment was started.' })
        .exactOptional(),
      url: z.url().meta({ description: 'Link to the deployment result.' }).exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment IN_PROGRESS deployment state.' }),
)

export type DeploymentStateInProgress = z.infer<typeof DeploymentStateInProgressSchema>

export const DeploymentStateUndeployedSchema = z.intersection(
  DeploymentStateSchema,
  z
    .looseObject({
      name: z
        .literal('UNDEPLOYED')
        .meta({ description: 'The name of deployment state (UNDEPLOYED).' })
        .exactOptional(),
      trigger_url: z.url().meta({ description: 'Link to trigger the deployment.' }).exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment UNDEPLOYED deployment state.' }),
)

export type DeploymentStateUndeployed = z.infer<typeof DeploymentStateUndeployedSchema>

export const DeploymentVariableSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      key: z.string().meta({ description: 'The unique name of the variable.' }).exactOptional(),
      secured: z
        .boolean()
        .meta({
          description:
            'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
        })
        .exactOptional(),
      uuid: z.string().meta({ description: 'The UUID identifying the variable.' }).exactOptional(),
      value: z
        .string()
        .meta({
          description: 'The value of the variable. If the variable is secured, this will be empty.',
        })
        .exactOptional(),
    })
    .meta({ description: 'A Pipelines deployment variable.' }),
)

export type DeploymentVariable = z.infer<typeof DeploymentVariableSchema>

export const DeploymentsDdevDeploymentEnvironmentSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      name: z.string().meta({ description: 'The name of the environment.' }).exactOptional(),
      uuid: z
        .string()
        .meta({ description: 'The UUID identifying the environment.' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment Environment.' }),
)

export type DeploymentsDdevDeploymentEnvironment = z.infer<
  typeof DeploymentsDdevDeploymentEnvironmentSchema
>

export const DeploymentsDdevDeploymentEnvironmentLockSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      environmentUuid: z
        .string()
        .meta({ description: 'The UUID identifying the environment.' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment Environment Lock.' }),
)

export type DeploymentsDdevDeploymentEnvironmentLock = z.infer<
  typeof DeploymentsDdevDeploymentEnvironmentLockSchema
>

export const DeploymentsDdevPaginatedEnvironmentsSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(DeploymentsDdevDeploymentEnvironmentSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of environments' })

export type DeploymentsDdevPaginatedEnvironments = z.infer<
  typeof DeploymentsDdevPaginatedEnvironmentsSchema
>

export const DeploymentsStgWestDeploymentEnvironmentSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      name: z.string().meta({ description: 'The name of the environment.' }).exactOptional(),
      uuid: z
        .string()
        .meta({ description: 'The UUID identifying the environment.' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment Environment.' }),
)

export type DeploymentsStgWestDeploymentEnvironment = z.infer<
  typeof DeploymentsStgWestDeploymentEnvironmentSchema
>

export const DeploymentsStgWestDeploymentEnvironmentLockSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      environmentUuid: z
        .string()
        .meta({ description: 'The UUID identifying the environment.' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Deployment Environment Lock.' }),
)

export type DeploymentsStgWestDeploymentEnvironmentLock = z.infer<
  typeof DeploymentsStgWestDeploymentEnvironmentLockSchema
>

export const DeploymentsStgWestPaginatedEnvironmentsSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(DeploymentsStgWestDeploymentEnvironmentSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of environments' })

export type DeploymentsStgWestPaginatedEnvironments = z.infer<
  typeof DeploymentsStgWestPaginatedEnvironmentsSchema
>

export const DiffstatSchema = z
  .looseObject({
    lines_added: z.int().exactOptional(),
    lines_removed: z.int().exactOptional(),
    new: CommitFileSchema.exactOptional(),
    old: CommitFileSchema.exactOptional(),
    status: z.enum(['added', 'removed', 'modified', 'renamed']).exactOptional(),
    type: z.string(),
  })
  .meta({
    description:
      'A diffstat object that includes a summary of changes made to a file between two commits.',
  })

export type Diffstat = z.infer<typeof DiffstatSchema>

export const EffectiveRepoBranchingModelSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      branch_types: z
        .array(
          z.strictObject({
            kind: z
              .enum(['feature', 'bugfix', 'release', 'hotfix'])
              .meta({ description: 'The kind of branch.' }),
            prefix: z
              .string()
              .meta({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
              }),
          }),
        )
        .min(0)
        .max(4)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'The active branch types.' })
        .exactOptional(),
      development: z
        .strictObject({
          branch: BranchSchema.exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
          use_mainbranch: z
            .boolean()
            .meta({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
        })
        .exactOptional(),
      production: z
        .strictObject({
          branch: BranchSchema.exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
          use_mainbranch: z
            .boolean()
            .meta({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
        })
        .exactOptional(),
    })
    .meta({ description: "A repository's effective branching model" }),
)

export type EffectiveRepoBranchingModel = z.infer<typeof EffectiveRepoBranchingModelSchema>

export const ErrorSchema = z
  .looseObject({
    error: z
      .strictObject({
        data: z
          .looseObject({})
          .meta({ description: 'Optional structured data that is endpoint-specific.' })
          .exactOptional(),
        detail: z.string().exactOptional(),
        message: z.string(),
      })
      .exactOptional(),
    type: z.string(),
  })
  .meta({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })

export type Error = z.infer<typeof ErrorSchema>

export const ExportOptionsSchema = z
  .looseObject({
    include_attachments: z.boolean().exactOptional(),
    project_key: z.string().exactOptional(),
    project_name: z.string().exactOptional(),
    send_email: z.boolean().exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'Options for issue export.' })

export type ExportOptions = z.infer<typeof ExportOptionsSchema>

export const HookEventSchema = z
  .strictObject({
    category: z
      .string()
      .meta({ description: 'The category this event belongs to.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'More detailed description of the webhook event type.' })
      .exactOptional(),
    event: z
      .enum([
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
      ])
      .meta({ description: 'The event identifier.' })
      .exactOptional(),
    label: z.string().meta({ description: 'Summary of the webhook event type.' }).exactOptional(),
  })
  .meta({ description: 'An event, associated with a resource or subject type.' })

export type HookEvent = z.infer<typeof HookEventSchema>

export const MilestoneSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      id: z.int().exactOptional(),
      links: z
        .strictObject({
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      name: z.string().exactOptional(),
    })
    .meta({ description: "A milestone as defined in a repository's issue tracker." }),
)

export type Milestone = z.infer<typeof MilestoneSchema>

export const VersionSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      id: z.int().exactOptional(),
      links: z
        .strictObject({
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      name: z.string().exactOptional(),
    })
    .meta({ description: "A version as defined in a repository's issue tracker." }),
)

export type Version = z.infer<typeof VersionSchema>

export const IssueSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      assignee: AccountSchema.exactOptional(),
      component: ComponentSchema.exactOptional(),
      content: z
        .strictObject({
          html: z
            .string()
            .meta({ description: "The user's content rendered as HTML." })
            .exactOptional(),
          markup: z
            .enum(['markdown', 'creole', 'plaintext'])
            .meta({
              description: 'The type of markup language the raw content is to be interpreted in.',
            })
            .exactOptional(),
          raw: z
            .string()
            .meta({ description: 'The text as it was typed by a user.' })
            .exactOptional(),
        })
        .exactOptional(),
      created_on: z.iso.datetime({ offset: true }).exactOptional(),
      edited_on: z.iso.datetime({ offset: true }).exactOptional(),
      id: z.int().exactOptional(),
      kind: z.enum(['bug', 'enhancement', 'proposal', 'task']).exactOptional(),
      links: z
        .strictObject({
          attachments: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          comments: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          html: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          vote: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          watch: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      milestone: MilestoneSchema.exactOptional(),
      priority: z.enum(['trivial', 'minor', 'major', 'critical', 'blocker']).exactOptional(),
      reporter: AccountSchema.exactOptional(),
      repository: RepositorySchema.exactOptional(),
      state: z
        .enum(['new', 'open', 'resolved', 'on hold', 'invalid', 'duplicate', 'wontfix', 'closed'])
        .exactOptional(),
      title: z.string().exactOptional(),
      updated_on: z.iso.datetime({ offset: true }).exactOptional(),
      version: VersionSchema.exactOptional(),
      votes: z.int().exactOptional(),
    })
    .meta({ description: 'An issue.' }),
)

export type Issue = z.infer<typeof IssueSchema>

export const IssueAttachmentSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      links: z
        .strictObject({
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      name: z.string().exactOptional(),
    })
    .meta({
      description:
        "An issue file attachment's meta data. Note this does not contain the file's actual contents.",
    }),
)

export type IssueAttachment = z.infer<typeof IssueAttachmentSchema>

export const IssueChangeSchema = z
  .looseObject({
    changes: z
      .strictObject({
        assignee: z
          .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
          .exactOptional(),
        component: z
          .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
          .exactOptional(),
        content: z
          .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
          .exactOptional(),
        kind: z
          .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
          .exactOptional(),
        milestone: z
          .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
          .exactOptional(),
        priority: z
          .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
          .exactOptional(),
        state: z
          .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
          .exactOptional(),
        title: z
          .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
          .exactOptional(),
        version: z
          .strictObject({ new: z.string().exactOptional(), old: z.string().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    created_on: z.iso.datetime({ offset: true }).exactOptional(),
    issue: IssueSchema.exactOptional(),
    links: z
      .strictObject({
        issue: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
        self: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
    message: z
      .strictObject({
        html: z
          .string()
          .meta({ description: "The user's content rendered as HTML." })
          .exactOptional(),
        markup: z
          .enum(['markdown', 'creole', 'plaintext'])
          .meta({
            description: 'The type of markup language the raw content is to be interpreted in.',
          })
          .exactOptional(),
        raw: z
          .string()
          .meta({ description: 'The text as it was typed by a user.' })
          .exactOptional(),
      })
      .exactOptional(),
    name: z.string().exactOptional(),
    type: z.string(),
    user: AccountSchema.exactOptional(),
  })
  .meta({ description: 'An issue change.' })

export type IssueChange = z.infer<typeof IssueChangeSchema>

export const IssueCommentSchema = z.intersection(
  CommentSchema,
  z.looseObject({ issue: IssueSchema.exactOptional() }).meta({ description: 'A issue comment.' }),
)

export type IssueComment = z.infer<typeof IssueCommentSchema>

export const IssueJobStatusSchema = z
  .strictObject({
    count: z
      .int()
      .meta({ description: 'The total number of issues already imported/exported' })
      .exactOptional(),
    pct: z
      .number()
      .min(0)
      .max(100)
      .meta({ description: 'The percentage of issues already imported/exported' })
      .exactOptional(),
    phase: z.string().meta({ description: 'The phase of the import/export job' }).exactOptional(),
    status: z
      .enum(['ACCEPTED', 'STARTED', 'RUNNING', 'FAILURE'])
      .meta({ description: 'The status of the import/export job' })
      .exactOptional(),
    total: z
      .int()
      .meta({ description: 'The total number of issues being imported/exported' })
      .exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ description: 'The status of an import or export job' })

export type IssueJobStatus = z.infer<typeof IssueJobStatusSchema>

export const JiraProjectSchema = z.intersection(
  ObjectSchema,
  z.any().meta({ description: 'A Jira Project.' }),
)

export type JiraProject = z.infer<typeof JiraProjectSchema>

export const JiraSiteSchema = z.intersection(
  ObjectSchema,
  z.any().meta({ description: 'A Jira Site.' }),
)

export type JiraSite = z.infer<typeof JiraSiteSchema>

export const PageSchema = z.strictObject({
  next: z
    .url()
    .meta({
      description:
        'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
    })
    .exactOptional(),
  page: z
    .int()
    .min(1)
    .meta({
      description:
        'Page number of the current results. This is an optional element that is not provided in all responses.',
    })
    .exactOptional(),
  pagelen: z
    .int()
    .min(1)
    .meta({
      description:
        'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
    })
    .exactOptional(),
  previous: z
    .url()
    .meta({
      description:
        'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
    })
    .exactOptional(),
  size: z
    .int()
    .min(0)
    .meta({
      description:
        'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
    })
    .exactOptional(),
})

export type Page = z.infer<typeof PageSchema>

export const PaginatedAccountsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(AccountSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of accounts.' })

export type PaginatedAccounts = z.infer<typeof PaginatedAccountsSchema>

export const ReportAnnotationSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      annotation_type: z
        .enum(['VULNERABILITY', 'CODE_SMELL', 'BUG'])
        .meta({ description: 'The type of the report.' })
        .exactOptional(),
      created_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the report was created.' })
        .exactOptional(),
      details: z
        .string()
        .meta({ description: 'The details to show to users when clicking on the annotation.' })
        .exactOptional(),
      external_id: z
        .string()
        .meta({
          description:
            "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
        })
        .exactOptional(),
      line: z
        .int()
        .min(1)
        .meta({
          description:
            'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
        })
        .exactOptional(),
      link: z
        .url()
        .meta({ description: 'A URL linking to the annotation in an external tool.' })
        .exactOptional(),
      path: z
        .string()
        .meta({
          description:
            'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
        })
        .exactOptional(),
      result: z
        .enum(['PASSED', 'FAILED', 'SKIPPED', 'IGNORED'])
        .meta({ description: 'The state of the report. May be set to PENDING and later updated.' })
        .exactOptional(),
      severity: z
        .enum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])
        .meta({ description: 'The severity of the annotation.' })
        .exactOptional(),
      summary: z.string().meta({ description: 'The message to display to users.' }).exactOptional(),
      updated_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the report was updated.' })
        .exactOptional(),
      uuid: z
        .string()
        .meta({ description: 'The UUID that can be used to identify the annotation.' })
        .exactOptional(),
    })
    .meta({ description: 'A report for a commit.' }),
)

export type ReportAnnotation = z.infer<typeof ReportAnnotationSchema>

export const PaginatedAnnotationsSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(ReportAnnotationSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of annotations.' })

export type PaginatedAnnotations = z.infer<typeof PaginatedAnnotationsSchema>

export const PaginatedBranchesSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(BranchSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of branches.' })

export type PaginatedBranches = z.infer<typeof PaginatedBranchesSchema>

export const PaginatedBranchrestrictionsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(BranchrestrictionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of branch restriction rules.' })

export type PaginatedBranchrestrictions = z.infer<typeof PaginatedBranchrestrictionsSchema>

export const PaginatedChangesetSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(BaseCommitSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of commits.' })

export type PaginatedChangeset = z.infer<typeof PaginatedChangesetSchema>

export const PaginatedCommitCommentsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(CommitCommentSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of commit comments.' })

export type PaginatedCommitComments = z.infer<typeof PaginatedCommitCommentsSchema>

export const PaginatedCommitstatusesSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(CommitstatusSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of commit status objects.' })

export type PaginatedCommitstatuses = z.infer<typeof PaginatedCommitstatusesSchema>

export const PaginatedComponentsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(ComponentSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of issue tracker components.' })

export type PaginatedComponents = z.infer<typeof PaginatedComponentsSchema>

export const PaginatedDefaultReviewerAndTypeSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(DefaultReviewerAndTypeSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of default reviewers with reviewer type.' })

export type PaginatedDefaultReviewerAndType = z.infer<typeof PaginatedDefaultReviewerAndTypeSchema>

export const PaginatedDeployKeysSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(DeployKeySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of deploy keys.' })

export type PaginatedDeployKeys = z.infer<typeof PaginatedDeployKeysSchema>

export const PaginatedDeploymentVariableSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(DeploymentVariableSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of deployment variables.' })

export type PaginatedDeploymentVariable = z.infer<typeof PaginatedDeploymentVariableSchema>

export const PaginatedDeploymentsSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(DeploymentSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of deployments' })

export type PaginatedDeployments = z.infer<typeof PaginatedDeploymentsSchema>

export const PaginatedDiffstatsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(DiffstatSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of diffstats.' })

export type PaginatedDiffstats = z.infer<typeof PaginatedDiffstatsSchema>

export const PaginatedEnvironmentsSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(DeploymentEnvironmentSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of environments' })

export type PaginatedEnvironments = z.infer<typeof PaginatedEnvironmentsSchema>

export const PaginatedFilesSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(CommitFileSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of commit_file objects.' })

export type PaginatedFiles = z.infer<typeof PaginatedFilesSchema>

export const PaginatedHookEventsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(HookEventSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of webhook types available to subscribe on.' })

export type PaginatedHookEvents = z.infer<typeof PaginatedHookEventsSchema>

export const PaginatedIssueAttachmentsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z.array(IssueAttachmentSchema).min(0).exactOptional(),
  })
  .meta({ description: 'A paginated list of issue attachments.' })

export type PaginatedIssueAttachments = z.infer<typeof PaginatedIssueAttachmentsSchema>

export const PaginatedIssueCommentsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(IssueCommentSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of issue comments.' })

export type PaginatedIssueComments = z.infer<typeof PaginatedIssueCommentsSchema>

export const PaginatedIssuesSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(IssueSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of issues.' })

export type PaginatedIssues = z.infer<typeof PaginatedIssuesSchema>

export const PaginatedLogEntriesSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z.array(IssueChangeSchema).min(0).exactOptional(),
  })
  .meta({ description: 'A paginated list of issue changes.' })

export type PaginatedLogEntries = z.infer<typeof PaginatedLogEntriesSchema>

export const PaginatedMilestonesSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(MilestoneSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of issue tracker milestones.' })

export type PaginatedMilestones = z.infer<typeof PaginatedMilestonesSchema>

export const PipelineCacheSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      created_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the cache was created.' })
        .exactOptional(),
      file_size_bytes: z
        .int()
        .meta({ description: 'The size of the file containing the archive of the cache.' })
        .exactOptional(),
      key_hash: z
        .string()
        .meta({ description: 'The key hash of the cache version.' })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the cache.' }).exactOptional(),
      path: z
        .string()
        .meta({ description: 'The path where the cache contents were retrieved from.' })
        .exactOptional(),
      pipeline_uuid: z
        .string()
        .meta({ description: 'The UUID of the pipeline that created the cache.' })
        .exactOptional(),
      step_uuid: z
        .string()
        .meta({ description: 'The uuid of the step that created the cache.' })
        .exactOptional(),
      uuid: z
        .string()
        .meta({ description: 'The UUID identifying the pipeline cache.' })
        .exactOptional(),
    })
    .meta({
      description: 'A representation of metadata for a pipeline cache for given repository.',
    }),
)

export type PipelineCache = z.infer<typeof PipelineCacheSchema>

export const PaginatedPipelineCachesSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(PipelineCacheSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of pipeline caches' })

export type PaginatedPipelineCaches = z.infer<typeof PaginatedPipelineCachesSchema>

export const PipelineSshPublicKeySchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      key: z.string().meta({ description: 'The base64 encoded public key.' }).exactOptional(),
      key_type: z.string().meta({ description: 'The type of the public key.' }).exactOptional(),
      md5_fingerprint: z
        .string()
        .meta({ description: 'The MD5 fingerprint of the public key.' })
        .exactOptional(),
      sha256_fingerprint: z
        .string()
        .meta({ description: 'The SHA-256 fingerprint of the public key.' })
        .exactOptional(),
    })
    .meta({ description: 'A Pipelines known host public key.' }),
)

export type PipelineSshPublicKey = z.infer<typeof PipelineSshPublicKeySchema>

export const PipelineKnownHostSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      hostname: z.string().meta({ description: 'The hostname of the known host.' }).exactOptional(),
      public_key: PipelineSshPublicKeySchema.exactOptional(),
      uuid: z
        .string()
        .meta({ description: 'The UUID identifying the known host.' })
        .exactOptional(),
    })
    .meta({ description: 'A Pipelines known host.' }),
)

export type PipelineKnownHost = z.infer<typeof PipelineKnownHostSchema>

export const PaginatedPipelineKnownHostsSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(PipelineKnownHostSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of known hosts.' })

export type PaginatedPipelineKnownHosts = z.infer<typeof PaginatedPipelineKnownHostsSchema>

export const PipelineScheduleExecutionSchema = z.intersection(
  ObjectSchema,
  z.looseObject({}).meta({ description: 'A Pipelines schedule execution.' }),
)

export type PipelineScheduleExecution = z.infer<typeof PipelineScheduleExecutionSchema>

export const PaginatedPipelineScheduleExecutionsSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(PipelineScheduleExecutionSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of the executions of a schedule.' })

export type PaginatedPipelineScheduleExecutions = z.infer<
  typeof PaginatedPipelineScheduleExecutionsSchema
>

export const PipelineSelectorSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      pattern: z
        .string()
        .meta({ description: 'The name of the matching pipeline definition.' })
        .exactOptional(),
      type: z
        .enum(['branches', 'tags', 'bookmarks', 'default', 'custom'])
        .meta({ description: 'The type of selector.' })
        .exactOptional(),
    })
    .meta({
      description:
        'A representation of the selector that was used to identify the pipeline in the YML file.',
    }),
)

export type PipelineSelector = z.infer<typeof PipelineSelectorSchema>

export const PipelineTargetSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({})
    .meta({ description: 'A representation of the target that a pipeline executes on.' }),
)

export type PipelineTarget = z.infer<typeof PipelineTargetSchema>

export const PipelineScheduleSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      created_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the schedule was created.' })
        .exactOptional(),
      cron_pattern: z
        .string()
        .meta({ description: 'The cron expression that the schedule applies.' })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({ description: 'Whether the schedule is enabled.' })
        .exactOptional(),
      selector: PipelineSelectorSchema.exactOptional(),
      target: PipelineTargetSchema.exactOptional(),
      updated_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the schedule was updated.' })
        .exactOptional(),
      uuid: z.string().meta({ description: 'The UUID identifying the schedule.' }).exactOptional(),
    })
    .meta({ description: 'A Pipelines schedule.' }),
)

export type PipelineSchedule = z.infer<typeof PipelineScheduleSchema>

export const PaginatedPipelineSchedulesSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(PipelineScheduleSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of schedules' })

export type PaginatedPipelineSchedules = z.infer<typeof PaginatedPipelineSchedulesSchema>

export const PipelineImageSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({
        description:
          'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      })
      .exactOptional(),
    username: z
      .string()
      .meta({
        description:
          'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
  })

export type PipelineImage = z.infer<typeof PipelineImageSchema>

export const PipelineCommandSchema = z
  .object({
    command: z.string().meta({ description: 'The executable command.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the command.' }).exactOptional(),
  })
  .meta({ description: 'An executable pipeline command.' })

export type PipelineCommand = z.infer<typeof PipelineCommandSchema>

export const PipelineStepStateSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({})
    .meta({ description: 'The representation of the progress state of a pipeline step.' }),
)

export type PipelineStepState = z.infer<typeof PipelineStepStateSchema>

export const PipelineStepSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      completed_on: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
        })
        .exactOptional(),
      image: PipelineImageSchema.exactOptional(),
      script_commands: z
        .array(PipelineCommandSchema)
        .meta({
          description:
            'The list of build commands. These commands are executed in the build container.',
        })
        .exactOptional(),
      setup_commands: z
        .array(PipelineCommandSchema)
        .meta({
          description:
            'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
        })
        .exactOptional(),
      started_on: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
        })
        .exactOptional(),
      state: PipelineStepStateSchema.exactOptional(),
      uuid: z.string().meta({ description: 'The UUID identifying the step.' }).exactOptional(),
    })
    .meta({
      description:
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    }),
)

export type PipelineStep = z.infer<typeof PipelineStepSchema>

export const PaginatedPipelineStepsSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(PipelineStepSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of pipeline steps.' })

export type PaginatedPipelineSteps = z.infer<typeof PaginatedPipelineStepsSchema>

export const PipelineVariableSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      key: z.string().meta({ description: 'The unique name of the variable.' }).exactOptional(),
      secured: z
        .boolean()
        .meta({
          description:
            'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
        })
        .exactOptional(),
      uuid: z.string().meta({ description: 'The UUID identifying the variable.' }).exactOptional(),
      value: z
        .string()
        .meta({
          description: 'The value of the variable. If the variable is secured, this will be empty.',
        })
        .exactOptional(),
    })
    .meta({ description: 'A Pipelines variable.' }),
)

export type PipelineVariable = z.infer<typeof PipelineVariableSchema>

export const PaginatedPipelineVariablesSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(PipelineVariableSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of variables.' })

export type PaginatedPipelineVariables = z.infer<typeof PaginatedPipelineVariablesSchema>

export const PipelineStateSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({})
    .meta({ description: 'The representation of the progress state of a pipeline.' }),
)

export type PipelineState = z.infer<typeof PipelineStateSchema>

export const PipelineTriggerSchema = z.intersection(
  ObjectSchema,
  z.looseObject({}).meta({ description: 'A representation of the trigger used for a pipeline.' }),
)

export type PipelineTrigger = z.infer<typeof PipelineTriggerSchema>

export const PipelineSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      build_number: z
        .int()
        .meta({ description: 'The build number of the pipeline.' })
        .exactOptional(),
      build_seconds_used: z
        .int()
        .meta({ description: 'The number of build seconds used by this pipeline.' })
        .exactOptional(),
      completed_on: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
        })
        .exactOptional(),
      created_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the pipeline was created.' })
        .exactOptional(),
      creator: AccountSchema.exactOptional(),
      repository: RepositorySchema.exactOptional(),
      state: PipelineStateSchema.exactOptional(),
      target: PipelineTargetSchema.exactOptional(),
      trigger: PipelineTriggerSchema.exactOptional(),
      uuid: z.string().meta({ description: 'The UUID identifying the pipeline.' }).exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipeline. This represents an actual pipeline result.' }),
)

export type Pipeline = z.infer<typeof PipelineSchema>

export const PaginatedPipelinesSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(PipelineSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paged list of pipelines' })

export type PaginatedPipelines = z.infer<typeof PaginatedPipelinesSchema>

export const ProjectDeployKeySchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      added_on: z.iso.datetime({ offset: true }).exactOptional(),
      comment: z
        .string()
        .meta({ description: 'The comment parsed from the deploy key (if present)' })
        .exactOptional(),
      created_by: AccountSchema.exactOptional(),
      key: z.string().meta({ description: 'The deploy key value.' }).exactOptional(),
      label: z
        .string()
        .meta({ description: 'The user-defined label for the deploy key' })
        .exactOptional(),
      last_used: z.iso.datetime({ offset: true }).exactOptional(),
      links: z
        .strictObject({
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      project: ProjectSchema.exactOptional(),
    })
    .meta({ description: 'Represents deploy key for a project.' }),
)

export type ProjectDeployKey = z.infer<typeof ProjectDeployKeySchema>

export const PaginatedProjectDeployKeysSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(ProjectDeployKeySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of project deploy keys.' })

export type PaginatedProjectDeployKeys = z.infer<typeof PaginatedProjectDeployKeysSchema>

export const PaginatedProjectsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(ProjectSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of projects' })

export type PaginatedProjects = z.infer<typeof PaginatedProjectsSchema>

export const PullrequestEndpointSchema = z.strictObject({
  branch: z
    .strictObject({
      default_merge_strategy: z
        .string()
        .meta({
          description:
            'The default merge strategy, when this endpoint is the destination of the pull request.',
        })
        .exactOptional(),
      merge_strategies: z
        .array(z.enum(['merge_commit', 'squash', 'fast_forward']))
        .meta({
          description:
            'Available merge strategies, when this endpoint is the destination of the pull request.',
        })
        .exactOptional(),
      name: z.string().exactOptional(),
    })
    .exactOptional(),
  commit: z
    .strictObject({
      hash: z
        .string()
        .regex(/[0-9a-f]{7,}?/)
        .exactOptional(),
    })
    .exactOptional(),
  repository: RepositorySchema.exactOptional(),
})

export type PullrequestEndpoint = z.infer<typeof PullrequestEndpointSchema>

export const PullrequestSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      author: AccountSchema.exactOptional(),
      close_source_branch: z
        .boolean()
        .meta({
          description:
            'A boolean flag indicating if merging the pull request closes the source branch.',
        })
        .exactOptional(),
      closed_by: AccountSchema.exactOptional(),
      comment_count: z
        .int()
        .min(0)
        .meta({ description: 'The number of comments for a specific pull request.' })
        .exactOptional(),
      created_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The ISO8601 timestamp the request was created.' })
        .exactOptional(),
      destination: PullrequestEndpointSchema.exactOptional(),
      id: z
        .int()
        .meta({
          description:
            "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
        })
        .exactOptional(),
      links: z
        .strictObject({
          activity: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          approve: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          comments: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          commits: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          decline: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          diff: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          diffstat: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          html: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          merge: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      merge_commit: z
        .strictObject({
          hash: z
            .string()
            .regex(/[0-9a-f]{7,}?/)
            .exactOptional(),
        })
        .exactOptional(),
      participants: z
        .array(ParticipantSchema)
        .meta({
          description:
            "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
        })
        .exactOptional(),
      reason: z
        .string()
        .meta({
          description:
            'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
        })
        .exactOptional(),
      rendered: z
        .strictObject({
          description: z
            .strictObject({
              html: z
                .string()
                .meta({ description: "The user's content rendered as HTML." })
                .exactOptional(),
              markup: z
                .enum(['markdown', 'creole', 'plaintext'])
                .meta({
                  description:
                    'The type of markup language the raw content is to be interpreted in.',
                })
                .exactOptional(),
              raw: z
                .string()
                .meta({ description: 'The text as it was typed by a user.' })
                .exactOptional(),
            })
            .exactOptional(),
          reason: z
            .strictObject({
              html: z
                .string()
                .meta({ description: "The user's content rendered as HTML." })
                .exactOptional(),
              markup: z
                .enum(['markdown', 'creole', 'plaintext'])
                .meta({
                  description:
                    'The type of markup language the raw content is to be interpreted in.',
                })
                .exactOptional(),
              raw: z
                .string()
                .meta({ description: 'The text as it was typed by a user.' })
                .exactOptional(),
            })
            .exactOptional(),
          title: z
            .strictObject({
              html: z
                .string()
                .meta({ description: "The user's content rendered as HTML." })
                .exactOptional(),
              markup: z
                .enum(['markdown', 'creole', 'plaintext'])
                .meta({
                  description:
                    'The type of markup language the raw content is to be interpreted in.',
                })
                .exactOptional(),
              raw: z
                .string()
                .meta({ description: 'The text as it was typed by a user.' })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
          description:
            'User provided pull request text, interpreted in a markup language and rendered in HTML',
        })
        .exactOptional(),
      reviewers: z
        .array(AccountSchema)
        .meta({
          description:
            "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
        })
        .exactOptional(),
      source: PullrequestEndpointSchema.exactOptional(),
      state: z
        .enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])
        .meta({ description: "The pull request's current status." })
        .exactOptional(),
      summary: z
        .strictObject({
          html: z
            .string()
            .meta({ description: "The user's content rendered as HTML." })
            .exactOptional(),
          markup: z
            .enum(['markdown', 'creole', 'plaintext'])
            .meta({
              description: 'The type of markup language the raw content is to be interpreted in.',
            })
            .exactOptional(),
          raw: z
            .string()
            .meta({ description: 'The text as it was typed by a user.' })
            .exactOptional(),
        })
        .exactOptional(),
      task_count: z
        .int()
        .min(0)
        .meta({ description: 'The number of open tasks for a specific pull request.' })
        .exactOptional(),
      title: z.string().meta({ description: 'Title of the pull request.' }).exactOptional(),
      updated_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The ISO8601 timestamp the request was last updated.' })
        .exactOptional(),
    })
    .meta({ description: 'A pull request object.' }),
)

export type Pullrequest = z.infer<typeof PullrequestSchema>

export const PullrequestCommentSchema = z.intersection(
  CommentSchema,
  z
    .looseObject({ pullrequest: PullrequestSchema.exactOptional() })
    .meta({ description: 'A pullrequest comment.' }),
)

export type PullrequestComment = z.infer<typeof PullrequestCommentSchema>

export const PaginatedPullrequestCommentsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(PullrequestCommentSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of pullrequest comments.' })

export type PaginatedPullrequestComments = z.infer<typeof PaginatedPullrequestCommentsSchema>

export const PaginatedPullrequestsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(PullrequestSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of pullrequests.' })

export type PaginatedPullrequests = z.infer<typeof PaginatedPullrequestsSchema>

export const PaginatedRefsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(RefSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of refs.' })

export type PaginatedRefs = z.infer<typeof PaginatedRefsSchema>

export const ReportDataSchema = z
  .object({
    title: z
      .string()
      .meta({ description: 'A string describing what this data field represents.' })
      .exactOptional(),
    type: z
      .enum(['BOOLEAN', 'DATE', 'DURATION', 'LINK', 'NUMBER', 'PERCENTAGE', 'TEXT'])
      .meta({
        description:
          'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
      })
      .exactOptional(),
    value: z.object({}).meta({ description: 'The value of the data element.' }).exactOptional(),
  })
  .meta({ description: 'A key-value element that will be displayed along with the report.' })

export type ReportData = z.infer<typeof ReportDataSchema>

export const ReportSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      created_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the report was created.' })
        .exactOptional(),
      data: z
        .array(ReportDataSchema)
        .meta({
          description: 'An array of data fields to display information on the report. Maximum 10.',
        })
        .exactOptional(),
      details: z
        .string()
        .meta({ description: 'A string to describe the purpose of the report.' })
        .exactOptional(),
      external_id: z
        .string()
        .meta({
          description:
            "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
        })
        .exactOptional(),
      link: z
        .url()
        .meta({ description: 'A URL linking to the results of the report in an external tool.' })
        .exactOptional(),
      logo_url: z
        .url()
        .meta({
          description:
            'A URL to the report logo. If none is provided, the default insights logo will be used.',
        })
        .exactOptional(),
      remote_link_enabled: z
        .boolean()
        .meta({
          description:
            'If enabled, a remote link is created in Jira for the issue associated with the commit the report belongs to.',
        })
        .exactOptional(),
      report_type: z
        .enum(['SECURITY', 'COVERAGE', 'TEST', 'BUG'])
        .meta({ description: 'The type of the report.' })
        .exactOptional(),
      reporter: z
        .string()
        .meta({ description: 'A string to describe the tool or company who created the report.' })
        .exactOptional(),
      result: z
        .enum(['PASSED', 'FAILED', 'PENDING'])
        .meta({ description: 'The state of the report. May be set to PENDING and later updated.' })
        .exactOptional(),
      title: z.string().meta({ description: 'The title of the report.' }).exactOptional(),
      updated_on: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The timestamp when the report was updated.' })
        .exactOptional(),
      uuid: z
        .string()
        .meta({ description: 'The UUID that can be used to identify the report.' })
        .exactOptional(),
    })
    .meta({ description: 'A report for a commit.' }),
)

export type Report = z.infer<typeof ReportSchema>

export const PaginatedReportsSchema = z
  .object({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(ReportSchema)
      .min(0)
      .meta({ description: 'The values of the current page.' })
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of reports.' })

export type PaginatedReports = z.infer<typeof PaginatedReportsSchema>

export const PaginatedRepositoriesSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(RepositorySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of repositories.' })

export type PaginatedRepositories = z.infer<typeof PaginatedRepositoriesSchema>

export const RepositoryGroupPermissionSchema = z
  .looseObject({
    group: GroupSchema.exactOptional(),
    links: z
      .strictObject({
        self: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
    permission: z.enum(['read', 'write', 'admin', 'none']).exactOptional(),
    repository: RepositorySchema.exactOptional(),
    type: z.string(),
  })
  .meta({ description: "A group's permission for a given repository." })

export type RepositoryGroupPermission = z.infer<typeof RepositoryGroupPermissionSchema>

export const PaginatedRepositoryGroupPermissionsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(RepositoryGroupPermissionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of repository group permissions.' })

export type PaginatedRepositoryGroupPermissions = z.infer<
  typeof PaginatedRepositoryGroupPermissionsSchema
>

export const RepositoryPermissionSchema = z
  .looseObject({
    permission: z.enum(['read', 'write', 'admin', 'none']).exactOptional(),
    repository: RepositorySchema.exactOptional(),
    type: z.string(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: "A user's permission for a given repository." })

export type RepositoryPermission = z.infer<typeof RepositoryPermissionSchema>

export const PaginatedRepositoryPermissionsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(RepositoryPermissionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of repository permissions.' })

export type PaginatedRepositoryPermissions = z.infer<typeof PaginatedRepositoryPermissionsSchema>

export const RepositoryUserPermissionSchema = z
  .looseObject({
    links: z
      .strictObject({
        self: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
    permission: z.enum(['read', 'write', 'admin', 'none']).exactOptional(),
    repository: RepositorySchema.exactOptional(),
    type: z.string(),
    user: UserSchema.exactOptional(),
  })
  .meta({ description: "A user's direct permission for a given repository." })

export type RepositoryUserPermission = z.infer<typeof RepositoryUserPermissionSchema>

export const PaginatedRepositoryUserPermissionsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(RepositoryUserPermissionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of repository user permissions.' })

export type PaginatedRepositoryUserPermissions = z.infer<
  typeof PaginatedRepositoryUserPermissionsSchema
>

export const SnippetSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      created_on: z.iso.datetime({ offset: true }).exactOptional(),
      creator: AccountSchema.exactOptional(),
      id: z.int().min(0).exactOptional(),
      is_private: z.boolean().exactOptional(),
      owner: AccountSchema.exactOptional(),
      scm: z
        .literal('git')
        .meta({ description: 'The DVCS used to store the snippet.' })
        .exactOptional(),
      title: z.string().exactOptional(),
      updated_on: z.iso.datetime({ offset: true }).exactOptional(),
    })
    .meta({ description: 'A snippet object.' }),
)

export type Snippet = z.infer<typeof SnippetSchema>

export const SnippetCommentSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      links: z
        .strictObject({
          html: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      snippet: SnippetSchema.exactOptional(),
    })
    .meta({ description: 'A comment on a snippet.' }),
)

export type SnippetComment = z.infer<typeof SnippetCommentSchema>

export const PaginatedSnippetCommentsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(SnippetCommentSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of snippet comments.' })

export type PaginatedSnippetComments = z.infer<typeof PaginatedSnippetCommentsSchema>

export const SnippetCommitSchema = z.intersection(
  BaseCommitSchema,
  z
    .looseObject({
      links: z
        .strictObject({
          diff: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          html: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      snippet: SnippetSchema.exactOptional(),
    })
    .meta({ description: '' }),
)

export type SnippetCommit = z.infer<typeof SnippetCommitSchema>

export const PaginatedSnippetCommitSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z.array(SnippetCommitSchema).min(0).exactOptional(),
  })
  .meta({ description: 'A paginated list of snippet commits.' })

export type PaginatedSnippetCommit = z.infer<typeof PaginatedSnippetCommitSchema>

export const PaginatedSnippetsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(SnippetSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of snippets.' })

export type PaginatedSnippets = z.infer<typeof PaginatedSnippetsSchema>

export const SshKeySchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      comment: z
        .string()
        .meta({ description: 'The comment parsed from the SSH key (if present)' })
        .exactOptional(),
      created_on: z.iso.datetime({ offset: true }).exactOptional(),
      key: z
        .string()
        .meta({ description: 'The SSH public key value in OpenSSH format.' })
        .exactOptional(),
      label: z
        .string()
        .meta({ description: 'The user-defined label for the SSH key' })
        .exactOptional(),
      last_used: z.iso.datetime({ offset: true }).exactOptional(),
      links: z
        .strictObject({
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      uuid: z.string().meta({ description: "The SSH key's immutable ID." }).exactOptional(),
    })
    .meta({ description: 'Base type for representing SSH public keys.' }),
)

export type SshKey = z.infer<typeof SshKeySchema>

export const SshAccountKeySchema = z.intersection(
  SshKeySchema,
  z
    .looseObject({ owner: AccountSchema.exactOptional() })
    .meta({ description: 'Represents an SSH public key for a user.' }),
)

export type SshAccountKey = z.infer<typeof SshAccountKeySchema>

export const PaginatedSshUserKeysSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(SshAccountKeySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of SSH keys.' })

export type PaginatedSshUserKeys = z.infer<typeof PaginatedSshUserKeysSchema>

export const TagSchema = z.intersection(
  RefSchema,
  z
    .looseObject({
      date: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The date that the tag was created, if available' })
        .exactOptional(),
      message: z
        .string()
        .meta({ description: 'The message associated with the tag, if available.' })
        .exactOptional(),
      tagger: AuthorSchema.exactOptional(),
    })
    .meta({ description: 'A tag object, representing a tag in a repository.' }),
)

export type Tag = z.infer<typeof TagSchema>

export const PaginatedTagsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(TagSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of tags.' })

export type PaginatedTags = z.infer<typeof PaginatedTagsSchema>

export const TreeentrySchema = z
  .looseObject({
    commit: CommitSchema.exactOptional(),
    path: z.string().meta({ description: 'The path in the repository' }).exactOptional(),
    type: z.string(),
  })
  .meta({
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  })

export type Treeentry = z.infer<typeof TreeentrySchema>

export const PaginatedTreeentriesSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(TreeentrySchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of commit_file and/or commit_directory objects.' })

export type PaginatedTreeentries = z.infer<typeof PaginatedTreeentriesSchema>

export const PaginatedVersionsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(VersionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of issue tracker versions.' })

export type PaginatedVersions = z.infer<typeof PaginatedVersionsSchema>

export const WebhookSubscriptionSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      active: z.boolean().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).exactOptional(),
      description: z
        .string()
        .meta({ description: 'A user-defined description of the webhook.' })
        .exactOptional(),
      events: z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'The events this webhook is subscribed to.' })
        .exactOptional(),
      subject: ObjectSchema.exactOptional(),
      subject_type: z
        .enum(['repository', 'workspace'])
        .meta({
          description:
            'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
        })
        .exactOptional(),
      url: z.url().meta({ description: 'The URL events get delivered to.' }).exactOptional(),
      uuid: z.string().meta({ description: "The webhook's id" }).exactOptional(),
    })
    .meta({ description: 'A Webhook subscription.' }),
)

export type WebhookSubscription = z.infer<typeof WebhookSubscriptionSchema>

export const PaginatedWebhookSubscriptionsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(WebhookSubscriptionSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of webhook subscriptions' })

export type PaginatedWebhookSubscriptions = z.infer<typeof PaginatedWebhookSubscriptionsSchema>

export const WorkspaceMembershipSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      links: z
        .strictObject({
          self: z
            .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
            .meta({ description: 'A link to a resource related to this object.' })
            .exactOptional(),
        })
        .exactOptional(),
      user: AccountSchema.exactOptional(),
      workspace: WorkspaceSchema.exactOptional(),
    })
    .meta({
      description: 'A Bitbucket workspace membership.\n            Links a user to a workspace.',
    }),
)

export type WorkspaceMembership = z.infer<typeof WorkspaceMembershipSchema>

export const PaginatedWorkspaceMembershipsSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(WorkspaceMembershipSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of workspace memberships.' })

export type PaginatedWorkspaceMemberships = z.infer<typeof PaginatedWorkspaceMembershipsSchema>

export const PaginatedWorkspacesSchema = z
  .strictObject({
    next: z
      .url()
      .meta({
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    page: z
      .int()
      .min(1)
      .meta({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      })
      .exactOptional(),
    pagelen: z
      .int()
      .min(1)
      .meta({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      })
      .exactOptional(),
    size: z
      .int()
      .min(0)
      .meta({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      })
      .exactOptional(),
    values: z
      .array(WorkspaceSchema)
      .min(0)
      .refine((val) => new Set(val).size === val.length)
      .exactOptional(),
  })
  .meta({ description: 'A paginated list of workspaces.' })

export type PaginatedWorkspaces = z.infer<typeof PaginatedWorkspacesSchema>

export const PipelineBuildNumberSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      next: z
        .int()
        .meta({ description: 'The next number that will be used as build number.' })
        .exactOptional(),
    })
    .meta({ description: 'A Pipelines build number.' }),
)

export type PipelineBuildNumber = z.infer<typeof PipelineBuildNumberSchema>

export const PipelineCacheContentUriSchema = z
  .object({
    uri: z.url().meta({ description: 'The uri for pipeline cache content.' }).exactOptional(),
  })
  .meta({ description: 'A representation of the location of pipeline cache content.' })

export type PipelineCacheContentUri = z.infer<typeof PipelineCacheContentUriSchema>

export const PipelineCommitTargetSchema = z.intersection(
  PipelineTargetSchema,
  z
    .looseObject({
      commit: CommitSchema.exactOptional(),
      selector: PipelineSelectorSchema.exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines commit target.' }),
)

export type PipelineCommitTarget = z.infer<typeof PipelineCommitTargetSchema>

export const PipelineErrorSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      key: z.string().meta({ description: 'The error key.' }).exactOptional(),
      message: z.string().meta({ description: 'The error message.' }).exactOptional(),
    })
    .meta({ description: 'An error causing a pipeline failure.' }),
)

export type PipelineError = z.infer<typeof PipelineErrorSchema>

export const PipelineRefTargetSchema = z.intersection(
  PipelineTargetSchema,
  z
    .looseObject({
      commit: CommitSchema.exactOptional(),
      ref_name: z.string().meta({ description: 'The name of the reference.' }).exactOptional(),
      ref_type: z
        .enum(['branch', 'tag', 'named_branch', 'bookmark'])
        .meta({ description: 'The type of reference (branch/tag).' })
        .exactOptional(),
      selector: PipelineSelectorSchema.exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines reference target.' }),
)

export type PipelineRefTarget = z.infer<typeof PipelineRefTargetSchema>

export const PipelineScheduleExecutionErroredSchema = z.intersection(
  PipelineScheduleExecutionSchema,
  z
    .looseObject({ error: PipelineErrorSchema.exactOptional() })
    .meta({ description: 'A Pipelines schedule execution that failed to be executed.' }),
)

export type PipelineScheduleExecutionErrored = z.infer<
  typeof PipelineScheduleExecutionErroredSchema
>

export const PipelineScheduleExecutionExecutedSchema = z.intersection(
  PipelineScheduleExecutionSchema,
  z
    .looseObject({ pipeline: PipelineSchema.exactOptional() })
    .meta({ description: 'A Pipelines executed schedule execution.' }),
)

export type PipelineScheduleExecutionExecuted = z.infer<
  typeof PipelineScheduleExecutionExecutedSchema
>

export const PipelineSshKeyPairSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      private_key: z
        .string()
        .meta({
          description:
            'The SSH private key. This value will be empty when retrieving the SSH key pair.',
        })
        .exactOptional(),
      public_key: z.string().meta({ description: 'The SSH public key.' }).exactOptional(),
    })
    .meta({ description: 'A Pipelines SSH key pair.' }),
)

export type PipelineSshKeyPair = z.infer<typeof PipelineSshKeyPairSchema>

export const PipelineStateCompletedResultSchema = z.intersection(
  ObjectSchema,
  z.looseObject({}).meta({ description: 'A result of a completed pipeline state.' }),
)

export type PipelineStateCompletedResult = z.infer<typeof PipelineStateCompletedResultSchema>

export const PipelineStateCompletedSchema = z.intersection(
  PipelineStateSchema,
  z
    .looseObject({
      name: z
        .literal('COMPLETED')
        .meta({ description: 'The name of pipeline state (COMPLETED).' })
        .exactOptional(),
      result: PipelineStateCompletedResultSchema.exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines COMPLETED pipeline state.' }),
)

export type PipelineStateCompleted = z.infer<typeof PipelineStateCompletedSchema>

export const PipelineStateCompletedErrorSchema = z.intersection(
  PipelineStateCompletedResultSchema,
  z
    .looseObject({
      error: PipelineErrorSchema.exactOptional(),
      name: z
        .literal('ERROR')
        .meta({ description: 'The name of the result (ERROR)' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines ERROR pipeline result.' }),
)

export type PipelineStateCompletedError = z.infer<typeof PipelineStateCompletedErrorSchema>

export const PipelineStateCompletedExpiredSchema = z.intersection(
  PipelineStateCompletedResultSchema,
  z
    .looseObject({
      name: z
        .literal('EXPIRED')
        .meta({ description: 'The name of the stopped result (EXPIRED).' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines EXPIRED pipeline result.' }),
)

export type PipelineStateCompletedExpired = z.infer<typeof PipelineStateCompletedExpiredSchema>

export const PipelineStateCompletedFailedSchema = z.intersection(
  PipelineStateCompletedResultSchema,
  z
    .looseObject({
      name: z
        .literal('FAILED')
        .meta({ description: 'The name of the failed result (FAILED).' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines FAILED pipeline result.' }),
)

export type PipelineStateCompletedFailed = z.infer<typeof PipelineStateCompletedFailedSchema>

export const PipelineStateCompletedStoppedSchema = z.intersection(
  PipelineStateCompletedResultSchema,
  z
    .looseObject({
      name: z
        .literal('STOPPED')
        .meta({ description: 'The name of the stopped result (STOPPED).' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines STOPPED pipeline result.' }),
)

export type PipelineStateCompletedStopped = z.infer<typeof PipelineStateCompletedStoppedSchema>

export const PipelineStateCompletedSuccessfulSchema = z.intersection(
  PipelineStateCompletedResultSchema,
  z
    .looseObject({
      name: z
        .literal('SUCCESSFUL')
        .meta({ description: 'The name of the successful result (SUCCESSFUL).' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines SUCCESSFUL pipeline result.' }),
)

export type PipelineStateCompletedSuccessful = z.infer<
  typeof PipelineStateCompletedSuccessfulSchema
>

export const PipelineStateInProgressStageSchema = z.intersection(
  ObjectSchema,
  z.looseObject({}).meta({ description: 'A result of an in progress pipeline state.' }),
)

export type PipelineStateInProgressStage = z.infer<typeof PipelineStateInProgressStageSchema>

export const PipelineStateInProgressSchema = z.intersection(
  PipelineStateSchema,
  z
    .looseObject({
      name: z
        .literal('IN_PROGRESS')
        .meta({ description: 'The name of pipeline state (IN_PROGRESS).' })
        .exactOptional(),
      stage: PipelineStateInProgressStageSchema.exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines IN_PROGRESS pipeline state.' }),
)

export type PipelineStateInProgress = z.infer<typeof PipelineStateInProgressSchema>

export const PipelineStateInProgressPausedSchema = z.intersection(
  PipelineStateInProgressStageSchema,
  z
    .looseObject({
      name: z
        .literal('PAUSED')
        .meta({ description: 'The name of the stage (PAUSED)' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.' }),
)

export type PipelineStateInProgressPaused = z.infer<typeof PipelineStateInProgressPausedSchema>

export const PipelineStateInProgressRunningSchema = z.intersection(
  PipelineStateInProgressStageSchema,
  z
    .looseObject({
      name: z
        .literal('RUNNING')
        .meta({ description: 'The name of the stage (RUNNING)' })
        .exactOptional(),
    })
    .meta({
      description: 'A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.',
    }),
)

export type PipelineStateInProgressRunning = z.infer<typeof PipelineStateInProgressRunningSchema>

export const PipelineStatePendingSchema = z.intersection(
  PipelineStateSchema,
  z
    .looseObject({
      name: z
        .literal('PENDING')
        .meta({ description: 'The name of pipeline state (PENDING).' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines PENDING pipeline state.' }),
)

export type PipelineStatePending = z.infer<typeof PipelineStatePendingSchema>

export const PipelineStepErrorSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      key: z.string().meta({ description: 'The error key.' }).exactOptional(),
      message: z.string().meta({ description: 'The error message.' }).exactOptional(),
    })
    .meta({ description: 'An error causing a step failure.' }),
)

export type PipelineStepError = z.infer<typeof PipelineStepErrorSchema>

export const PipelineStepStateCompletedResultSchema = z.intersection(
  ObjectSchema,
  z.looseObject({}).meta({ description: 'A result of a completed pipeline step state.' }),
)

export type PipelineStepStateCompletedResult = z.infer<
  typeof PipelineStepStateCompletedResultSchema
>

export const PipelineStepStateCompletedSchema = z.intersection(
  PipelineStepStateSchema,
  z
    .looseObject({
      name: z
        .literal('COMPLETED')
        .meta({ description: 'The name of pipeline step state (COMPLETED).' })
        .exactOptional(),
      result: PipelineStepStateCompletedResultSchema.exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines COMPLETED pipeline step state.' }),
)

export type PipelineStepStateCompleted = z.infer<typeof PipelineStepStateCompletedSchema>

export const PipelineStepStateCompletedErrorSchema = z.intersection(
  PipelineStepStateCompletedResultSchema,
  z
    .looseObject({
      error: PipelineStepErrorSchema.exactOptional(),
      name: z
        .literal('ERROR')
        .meta({ description: 'The name of the result (ERROR)' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines ERROR pipeline step result.' }),
)

export type PipelineStepStateCompletedError = z.infer<typeof PipelineStepStateCompletedErrorSchema>

export const PipelineStepStateCompletedExpiredSchema = z.intersection(
  PipelineStepStateCompletedResultSchema,
  z
    .looseObject({
      name: z
        .literal('EXPIRED')
        .meta({ description: 'The name of the result (EXPIRED)' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines EXPIRED pipeline step result.' }),
)

export type PipelineStepStateCompletedExpired = z.infer<
  typeof PipelineStepStateCompletedExpiredSchema
>

export const PipelineStepStateCompletedFailedSchema = z.intersection(
  PipelineStepStateCompletedResultSchema,
  z
    .looseObject({
      name: z
        .literal('FAILED')
        .meta({ description: 'The name of the result (FAILED)' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines FAILED pipeline step result.' }),
)

export type PipelineStepStateCompletedFailed = z.infer<
  typeof PipelineStepStateCompletedFailedSchema
>

export const PipelineStepStateCompletedNotRunSchema = z.intersection(
  PipelineStepStateCompletedResultSchema,
  z
    .looseObject({
      name: z
        .literal('NOT_RUN')
        .meta({ description: 'The name of the result (NOT_RUN)' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines NOT_RUN pipeline step result.' }),
)

export type PipelineStepStateCompletedNotRun = z.infer<
  typeof PipelineStepStateCompletedNotRunSchema
>

export const PipelineStepStateCompletedStoppedSchema = z.intersection(
  PipelineStepStateCompletedResultSchema,
  z
    .looseObject({
      name: z
        .literal('STOPPED')
        .meta({ description: 'The name of the result (STOPPED)' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines STOPPED pipeline step result.' }),
)

export type PipelineStepStateCompletedStopped = z.infer<
  typeof PipelineStepStateCompletedStoppedSchema
>

export const PipelineStepStateCompletedSuccessfulSchema = z.intersection(
  PipelineStepStateCompletedResultSchema,
  z
    .looseObject({
      name: z
        .literal('SUCCESSFUL')
        .meta({ description: 'The name of the result (SUCCESSFUL)' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines SUCCESSFUL pipeline step result.' }),
)

export type PipelineStepStateCompletedSuccessful = z.infer<
  typeof PipelineStepStateCompletedSuccessfulSchema
>

export const PipelineStepStateInProgressSchema = z.intersection(
  PipelineStepStateSchema,
  z
    .looseObject({
      name: z
        .literal('IN_PROGRESS')
        .meta({ description: 'The name of pipeline step state (IN_PROGRESS).' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines IN_PROGRESS pipeline step state.' }),
)

export type PipelineStepStateInProgress = z.infer<typeof PipelineStepStateInProgressSchema>

export const PipelineStepStatePendingSchema = z.intersection(
  PipelineStepStateSchema,
  z
    .looseObject({
      name: z
        .literal('PENDING')
        .meta({ description: 'The name of pipeline step state (PENDING).' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines PENDING pipeline step state.' }),
)

export type PipelineStepStatePending = z.infer<typeof PipelineStepStatePendingSchema>

export const PipelineStepStateReadySchema = z.intersection(
  PipelineStepStateSchema,
  z
    .looseObject({
      name: z
        .literal('READY')
        .meta({ description: 'The name of pipeline step state (READY).' })
        .exactOptional(),
    })
    .meta({ description: 'A Bitbucket Pipelines READY pipeline step state.' }),
)

export type PipelineStepStateReady = z.infer<typeof PipelineStepStateReadySchema>

export const PipelineTriggerManualSchema = z.intersection(
  PipelineTriggerSchema,
  z.looseObject({}).meta({ description: 'A Bitbucket Pipelines MANUAL trigger.' }),
)

export type PipelineTriggerManual = z.infer<typeof PipelineTriggerManualSchema>

export const PipelineTriggerPushSchema = z.intersection(
  PipelineTriggerSchema,
  z.looseObject({}).meta({ description: 'A Bitbucket Pipelines PUSH trigger.' }),
)

export type PipelineTriggerPush = z.infer<typeof PipelineTriggerPushSchema>

export const PipelinesConfigSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      enabled: z
        .boolean()
        .meta({ description: 'Whether Pipelines is enabled for the repository.' })
        .exactOptional(),
      repository: RepositorySchema.exactOptional(),
    })
    .meta({ description: 'The Pipelines configuration for a repository.' }),
)

export type PipelinesConfig = z.infer<typeof PipelinesConfigSchema>

export const PipelinesDdevPipelineStepSchema = z.intersection(
  ObjectSchema,
  z
    .any()
    .meta({
      description:
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    }),
)

export type PipelinesDdevPipelineStep = z.infer<typeof PipelinesDdevPipelineStepSchema>

export const PipelinesStgWestPipelineStepSchema = z.intersection(
  ObjectSchema,
  z
    .any()
    .meta({
      description:
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    }),
)

export type PipelinesStgWestPipelineStep = z.infer<typeof PipelinesStgWestPipelineStepSchema>

export const ProjectBranchingModelSchema = z.intersection(
  ObjectSchema,
  z
    .looseObject({
      branch_types: z
        .array(
          z.strictObject({
            kind: z
              .enum(['feature', 'bugfix', 'release', 'hotfix'])
              .meta({ description: 'The kind of branch.' }),
            prefix: z
              .string()
              .meta({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
              }),
          }),
        )
        .min(0)
        .max(4)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: 'The active branch types.' })
        .exactOptional(),
      development: z
        .strictObject({
          name: z
            .string()
            .meta({
              description:
                'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
            }),
          use_mainbranch: z
            .boolean()
            .meta({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
        })
        .exactOptional(),
      production: z
        .strictObject({
          name: z
            .string()
            .meta({
              description:
                'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
            }),
          use_mainbranch: z
            .boolean()
            .meta({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
        })
        .exactOptional(),
    })
    .meta({ description: "A project's branching model" }),
)

export type ProjectBranchingModel = z.infer<typeof ProjectBranchingModelSchema>

export const PullrequestMergeParametersSchema = z
  .looseObject({
    close_source_branch: z
      .boolean()
      .meta({
        description:
          'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
      })
      .exactOptional(),
    merge_strategy: z
      .enum(['merge_commit', 'squash', 'fast_forward'])
      .default('merge_commit')
      .meta({ description: 'The merge strategy that will be used to merge the pull request.' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'The commit message that will be used on the resulting commit.' })
      .exactOptional(),
    type: z.string(),
  })
  .meta({ description: 'The metadata that describes a pull request merge.' })

export type PullrequestMergeParameters = z.infer<typeof PullrequestMergeParametersSchema>

export const RepositoryInheritanceStateSchema = z
  .looseObject({ override_settings: z.object({}).exactOptional(), type: z.string() })
  .meta({ description: "A json object representing the repository's inheritance state values" })

export type RepositoryInheritanceState = z.infer<typeof RepositoryInheritanceStateSchema>

export const SearchSegmentSchema = z.object({
  match: z.boolean().meta({ readOnly: true }).exactOptional(),
  text: z.string().meta({ readOnly: true }).exactOptional(),
})

export type SearchSegment = z.infer<typeof SearchSegmentSchema>

export const SearchLineSchema = z.object({
  line: z.int32().meta({ readOnly: true }).exactOptional(),
  segments: z.array(SearchSegmentSchema).meta({ readOnly: true }).exactOptional(),
})

export type SearchLine = z.infer<typeof SearchLineSchema>

export const SearchContentMatchSchema = z.object({
  lines: z.array(SearchLineSchema).meta({ readOnly: true }).exactOptional(),
})

export type SearchContentMatch = z.infer<typeof SearchContentMatchSchema>

export const SearchCodeSearchResultSchema = z.object({
  content_match_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true })
    .exactOptional(),
  content_matches: z.array(SearchContentMatchSchema).meta({ readOnly: true }).exactOptional(),
  file: CommitFileSchema.exactOptional(),
  path_matches: z.array(SearchSegmentSchema).meta({ readOnly: true }).exactOptional(),
  type: z.string().meta({ readOnly: true }).exactOptional(),
})

export type SearchCodeSearchResult = z.infer<typeof SearchCodeSearchResultSchema>

export const SearchResultPageSchema = z.object({
  next: z.url().meta({ readOnly: true }).exactOptional(),
  page: z.int32().meta({ readOnly: true }).exactOptional(),
  pagelen: z.int32().meta({ readOnly: true }).exactOptional(),
  previous: z.url().meta({ readOnly: true }).exactOptional(),
  query_substituted: z.boolean().meta({ readOnly: true }).exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ readOnly: true })
    .exactOptional(),
  values: z.array(SearchCodeSearchResultSchema).meta({ readOnly: true }).exactOptional(),
})

export type SearchResultPage = z.infer<typeof SearchResultPageSchema>

export const StgWestReportSchema = z.intersection(
  ObjectSchema,
  z.any().meta({ description: 'A report for a commit.' }),
)

export type StgWestReport = z.infer<typeof StgWestReportSchema>

export const SubjectTypesSchema = z
  .strictObject({
    repository: z
      .strictObject({
        events: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
    workspace: z
      .strictObject({
        events: z
          .strictObject({ href: z.url().exactOptional(), name: z.string().exactOptional() })
          .meta({ description: 'A link to a resource related to this object.' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({
    description: 'The mapping of resource/subject types pointing to their individual event types.',
  })

export type SubjectTypes = z.infer<typeof SubjectTypesSchema>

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
  content: { 'application/json': { schema: ApplicationPropertySchema } },
  description: 'The application property to create or update.',
  required: true,
}
export const PipelineVariableRequestBody = {
  content: { 'application/json': { schema: PipelineVariableSchema } },
  description: 'The updated variable.',
  required: true,
}
export const PipelineVariable2RequestBody = {
  content: { 'application/json': { schema: PipelineVariableSchema } },
  description: 'The variable to create.',
}
export const ProjectRequestBody = {
  content: { 'application/json': { schema: ProjectSchema } },
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: SnippetSchema } },
  description: 'The new snippet object.',
  required: true,
}

export const putAddonHandler = defineHandler({})

export const deleteAddonHandler = defineHandler({})

export const getAddonLinkersHandler = defineHandler({})

export const getAddonLinkersLinkerKeyHandler = defineHandler({
  param: z.object({ linker_key: z.string() }),
})

export const getAddonLinkersLinkerKeyValuesHandler = defineHandler({
  param: z.object({ linker_key: z.string() }),
})

export const putAddonLinkersLinkerKeyValuesHandler = defineHandler({
  param: z.object({ linker_key: z.string() }),
})

export const postAddonLinkersLinkerKeyValuesHandler = defineHandler({
  param: z.object({ linker_key: z.string() }),
})

export const deleteAddonLinkersLinkerKeyValuesHandler = defineHandler({
  param: z.object({ linker_key: z.string() }),
})

export const getAddonLinkersLinkerKeyValuesValueIdHandler = defineHandler({
  param: z.object({
    linker_key: z.string(),
    value_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteAddonLinkersLinkerKeyValuesValueIdHandler = defineHandler({
  param: z.object({
    linker_key: z.string(),
    value_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getHookEventsHandler = defineHandler({ response: SubjectTypesSchema })

export const getHookEventsSubjectTypeHandler = defineHandler({
  param: z.object({ subject_type: z.enum(['repository', 'workspace']) }),
  response: PaginatedHookEventsSchema,
})

export const getPullrequestsSelectedUserHandler = defineHandler({
  param: z.object({ selected_user: z.string() }),
  query: z.object({ state: z.enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).exactOptional() }),
  response: PaginatedPullrequestsSchema,
})

export const getRepositoriesHandler = defineHandler({
  query: z.object({
    after: z.string().exactOptional(),
    role: z.enum(['admin', 'contributor', 'member', 'owner']).exactOptional(),
    q: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: PaginatedRepositoriesSchema,
})

export const getRepositoriesWorkspaceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    role: z.enum(['admin', 'contributor', 'member', 'owner']).exactOptional(),
    q: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: PaginatedRepositoriesSchema,
})

export const getRepositoriesWorkspaceRepoSlugHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: RepositorySchema,
})

export const putRepositoriesWorkspaceRepoSlugHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  json: RepositorySchema,
  response: RepositorySchema,
})

export const postRepositoriesWorkspaceRepoSlugHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  json: RepositorySchema,
  response: RepositorySchema,
})

export const deleteRepositoriesWorkspaceRepoSlugHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ redirect_to: z.string().exactOptional() }),
})

export const getRepositoriesWorkspaceRepoSlugBranchRestrictionsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ kind: z.string().exactOptional(), pattern: z.string().exactOptional() }),
  response: PaginatedBranchrestrictionsSchema,
})

export const postRepositoriesWorkspaceRepoSlugBranchRestrictionsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  json: BranchrestrictionSchema,
  response: BranchrestrictionSchema,
})

export const getRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler = defineHandler({
  param: z.object({ id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: BranchrestrictionSchema,
})

export const putRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler = defineHandler({
  param: z.object({ id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  json: BranchrestrictionSchema,
  response: BranchrestrictionSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugBranchRestrictionsIdHandler = defineHandler({
  param: z.object({ id: z.string(), repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugBranchingModelHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: BranchingModelSchema,
})

export const getRepositoriesWorkspaceRepoSlugBranchingModelSettingsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: BranchingModelSettingsSchema,
})

export const putRepositoriesWorkspaceRepoSlugBranchingModelSettingsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: BranchingModelSettingsSchema,
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitHandler = defineHandler({
  param: z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: CommitSchema,
})

export const postRepositoriesWorkspaceRepoSlugCommitCommitApproveHandler = defineHandler({
  param: z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: ParticipantSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugCommitCommitApproveHandler = defineHandler({
  param: z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitCommentsHandler = defineHandler({
  param: z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
  response: PaginatedCommitCommentsSchema,
})

export const postRepositoriesWorkspaceRepoSlugCommitCommitCommentsHandler = defineHandler({
  param: z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
  json: CommitCommentSchema,
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler = defineHandler({
  param: z.object({
    comment_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    commit: z.string(),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  response: CommitCommentSchema,
})

export const putRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler = defineHandler({
  param: z.object({
    comment_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    commit: z.string(),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  json: CommitCommentSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugCommitCommitCommentsCommentIdHandler =
  defineHandler({
    param: z.object({
      comment_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      commit: z.string(),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      commit: z.string(),
      app_key: z.string(),
      property_name: z.string(),
    }),
    response: ApplicationPropertySchema,
  })

export const putRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      commit: z.string(),
      app_key: z.string(),
      property_name: z.string(),
    }),
    json: ApplicationPropertySchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugCommitCommitPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      commit: z.string(),
      app_key: z.string(),
      property_name: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugCommitCommitPullrequestsHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string(), commit: z.string() }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pagelen: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(30)
      .exactOptional(),
  }),
  response: PaginatedPullrequestsSchema,
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitReportsHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string(), commit: z.string() }),
  response: PaginatedReportsSchema,
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    repo_slug: z.string(),
    commit: z.string(),
    reportId: z.string(),
  }),
  response: ReportSchema,
})

export const putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    repo_slug: z.string(),
    commit: z.string(),
    reportId: z.string(),
  }),
  json: ReportSchema,
  response: ReportSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    repo_slug: z.string(),
    commit: z.string(),
    reportId: z.string(),
  }),
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      commit: z.string(),
      reportId: z.string(),
    }),
    response: PaginatedAnnotationsSchema,
  })

export const postRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      commit: z.string(),
      reportId: z.string(),
    }),
    json: z.array(ReportAnnotationSchema).min(1).max(100),
    response: z.array(ReportAnnotationSchema),
  })

export const getRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      commit: z.string(),
      reportId: z.string(),
      annotationId: z.string(),
    }),
    response: ReportAnnotationSchema,
  })

export const putRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      commit: z.string(),
      reportId: z.string(),
      annotationId: z.string(),
    }),
    json: ReportAnnotationSchema,
    response: ReportAnnotationSchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugCommitCommitReportsReportIdAnnotationsAnnotationIdHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      commit: z.string(),
      reportId: z.string(),
      annotationId: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugCommitCommitStatusesHandler = defineHandler({
  param: z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
  response: PaginatedCommitstatusesSchema,
})

export const postRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildHandler = defineHandler({
  param: z.object({ commit: z.string(), repo_slug: z.string(), workspace: z.string() }),
  json: CommitstatusSchema,
  response: CommitstatusSchema,
})

export const getRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyHandler = defineHandler({
  param: z.object({
    commit: z.string(),
    key: z.string(),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  response: CommitstatusSchema,
})

export const putRepositoriesWorkspaceRepoSlugCommitCommitStatusesBuildKeyHandler = defineHandler({
  param: z.object({
    commit: z.string(),
    key: z.string(),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  json: CommitstatusSchema,
  response: CommitstatusSchema,
})

export const getRepositoriesWorkspaceRepoSlugCommitsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedChangesetSchema,
})

export const postRepositoriesWorkspaceRepoSlugCommitsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedChangesetSchema,
})

export const getRepositoriesWorkspaceRepoSlugCommitsRevisionHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), revision: z.string(), workspace: z.string() }),
  response: PaginatedChangesetSchema,
})

export const postRepositoriesWorkspaceRepoSlugCommitsRevisionHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), revision: z.string(), workspace: z.string() }),
  response: PaginatedChangesetSchema,
})

export const getRepositoriesWorkspaceRepoSlugComponentsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedComponentsSchema,
})

export const getRepositoriesWorkspaceRepoSlugComponentsComponentIdHandler = defineHandler({
  param: z.object({
    component_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  response: ComponentSchema,
})

export const getRepositoriesWorkspaceRepoSlugDefaultReviewersHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedAccountsSchema,
})

export const getRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), target_username: z.string(), workspace: z.string() }),
  response: AccountSchema,
})

export const putRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), target_username: z.string(), workspace: z.string() }),
  response: AccountSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugDefaultReviewersTargetUsernameHandler =
  defineHandler({
    param: z.object({ repo_slug: z.string(), target_username: z.string(), workspace: z.string() }),
  })

export const getRepositoriesWorkspaceRepoSlugDeployKeysHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedDeployKeysSchema,
})

export const postRepositoriesWorkspaceRepoSlugDeployKeysHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: DeployKeySchema,
})

export const getRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: DeployKeySchema,
})

export const putRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: DeployKeySchema,
})

export const deleteRepositoriesWorkspaceRepoSlugDeployKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugDeploymentsIndexHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  response: PaginatedDeploymentsSchema,
})

export const getRepositoriesWorkspaceRepoSlugDeploymentsDeploymentUuidHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string(), deployment_uuid: z.string() }),
  response: DeploymentSchema,
})

export const getRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }),
    response: PaginatedDeploymentVariableSchema,
  })

export const postRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }),
    json: DeploymentVariableSchema,
    response: DeploymentVariableSchema,
  })

export const putRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      environment_uuid: z.string(),
      variable_uuid: z.string(),
    }),
    json: DeploymentVariableSchema,
    response: DeploymentVariableSchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugDeploymentsConfigEnvironmentsEnvironmentUuidVariablesVariableUuidHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      environment_uuid: z.string(),
      variable_uuid: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugDiffSpecHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), spec: z.string(), workspace: z.string() }),
  query: z.object({
    context: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    path: z.string().exactOptional(),
    ignore_whitespace: z.stringbool().exactOptional(),
    binary: z.stringbool().exactOptional(),
    renames: z.stringbool().exactOptional(),
    merge: z.stringbool().exactOptional(),
    topic: z.stringbool().exactOptional(),
  }),
})

export const getRepositoriesWorkspaceRepoSlugDiffstatSpecHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), spec: z.string(), workspace: z.string() }),
  query: z.object({
    ignore_whitespace: z.stringbool().exactOptional(),
    merge: z.stringbool().exactOptional(),
    path: z.string().exactOptional(),
    renames: z.stringbool().exactOptional(),
    topic: z.stringbool().exactOptional(),
  }),
  response: PaginatedDiffstatsSchema,
})

export const getRepositoriesWorkspaceRepoSlugDownloadsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
})

export const postRepositoriesWorkspaceRepoSlugDownloadsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugDownloadsFilenameHandler = defineHandler({
  param: z.object({ filename: z.string(), repo_slug: z.string(), workspace: z.string() }),
})

export const deleteRepositoriesWorkspaceRepoSlugDownloadsFilenameHandler = defineHandler({
  param: z.object({ filename: z.string(), repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugEffectiveBranchingModelHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: EffectiveRepoBranchingModelSchema,
})

export const getRepositoriesWorkspaceRepoSlugEffectiveDefaultReviewersHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedDefaultReviewerAndTypeSchema,
})

export const getRepositoriesWorkspaceRepoSlugEnvironmentsIndexHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  response: PaginatedEnvironmentsSchema,
})

export const postRepositoriesWorkspaceRepoSlugEnvironmentsIndexHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  json: DeploymentEnvironmentSchema,
  response: DeploymentEnvironmentSchema,
})

export const getRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }),
  response: DeploymentEnvironmentSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }),
})

export const postRepositoriesWorkspaceRepoSlugEnvironmentsEnvironmentUuidChangesIndexHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), environment_uuid: z.string() }),
  })

export const getRepositoriesWorkspaceRepoSlugFilehistoryCommitPathHandler = defineHandler({
  param: z.object({
    commit: z.string(),
    path: z.string(),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  query: z.object({
    renames: z.string().exactOptional(),
    q: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: PaginatedFilesSchema,
})

export const getRepositoriesWorkspaceRepoSlugForksHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  query: z.object({
    role: z.enum(['admin', 'contributor', 'member', 'owner']).exactOptional(),
    q: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: PaginatedRepositoriesSchema,
})

export const postRepositoriesWorkspaceRepoSlugForksHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  json: RepositorySchema,
  response: RepositorySchema,
})

export const getRepositoriesWorkspaceRepoSlugHooksHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedWebhookSubscriptionsSchema,
})

export const postRepositoriesWorkspaceRepoSlugHooksHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: WebhookSubscriptionSchema,
})

export const getRepositoriesWorkspaceRepoSlugHooksUidHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), uid: z.string(), workspace: z.string() }),
  response: WebhookSubscriptionSchema,
})

export const putRepositoriesWorkspaceRepoSlugHooksUidHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), uid: z.string(), workspace: z.string() }),
  response: WebhookSubscriptionSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugHooksUidHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), uid: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugIssuesHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedIssuesSchema,
})

export const postRepositoriesWorkspaceRepoSlugIssuesHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  json: IssueSchema,
  response: IssueSchema,
})

export const postRepositoriesWorkspaceRepoSlugIssuesExportHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  json: ExportOptionsSchema,
})

export const getRepositoriesWorkspaceRepoSlugIssuesExportRepoNameIssuesTaskIdZipHandler =
  defineHandler({
    param: z.object({
      repo_name: z.string(),
      repo_slug: z.string(),
      task_id: z.string(),
      workspace: z.string(),
    }),
    response: IssueJobStatusSchema,
  })

export const getRepositoriesWorkspaceRepoSlugIssuesImportHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: IssueJobStatusSchema,
})

export const postRepositoriesWorkspaceRepoSlugIssuesImportHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: IssueJobStatusSchema,
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: IssueSchema,
})

export const putRepositoriesWorkspaceRepoSlugIssuesIssueIdHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: IssueSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: IssueSchema,
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedIssueAttachmentsSchema,
})

export const postRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsPathHandler = defineHandler({
  param: z.object({
    issue_id: z.string(),
    path: z.string(),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
})

export const deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdAttachmentsPathHandler = defineHandler(
  {
    param: z.object({
      issue_id: z.string(),
      path: z.string(),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
  },
)

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdChangesHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
  response: PaginatedLogEntriesSchema,
})

export const postRepositoriesWorkspaceRepoSlugIssuesIssueIdChangesHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  json: IssueChangeSchema,
  response: IssueChangeSchema,
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdChangesChangeIdHandler = defineHandler({
  param: z.object({
    change_id: z.string(),
    issue_id: z.string(),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  response: IssueChangeSchema,
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ q: z.string().exactOptional() }),
  response: PaginatedIssueCommentsSchema,
})

export const postRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  json: IssueCommentSchema,
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentIdHandler = defineHandler({
  param: z.object({
    comment_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    issue_id: z.string(),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  response: IssueCommentSchema,
})

export const putRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentIdHandler = defineHandler({
  param: z.object({
    comment_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    issue_id: z.string(),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  json: IssueCommentSchema,
  response: IssueCommentSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdCommentsCommentIdHandler =
  defineHandler({
    param: z.object({
      comment_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      issue_id: z.string(),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdVoteHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: ErrorSchema,
})

export const putRepositoriesWorkspaceRepoSlugIssuesIssueIdVoteHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: ErrorSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdVoteHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugIssuesIssueIdWatchHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: ErrorSchema,
})

export const putRepositoriesWorkspaceRepoSlugIssuesIssueIdWatchHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: ErrorSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugIssuesIssueIdWatchHandler = defineHandler({
  param: z.object({ issue_id: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: ErrorSchema,
})

export const getRepositoriesWorkspaceRepoSlugMergeBaseRevspecHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), revspec: z.string(), workspace: z.string() }),
  response: CommitSchema,
})

export const getRepositoriesWorkspaceRepoSlugMilestonesHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedMilestonesSchema,
})

export const getRepositoriesWorkspaceRepoSlugMilestonesMilestoneIdHandler = defineHandler({
  param: z.object({
    milestone_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  response: MilestoneSchema,
})

export const getRepositoriesWorkspaceRepoSlugOverrideSettingsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: RepositoryInheritanceStateSchema,
})

export const putRepositoriesWorkspaceRepoSlugOverrideSettingsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugPatchSpecHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), spec: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedRepositoryGroupPermissionsSchema,
})

export const getRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler =
  defineHandler({
    param: z.object({ group_slug: z.string(), repo_slug: z.string(), workspace: z.string() }),
    response: RepositoryGroupPermissionSchema,
  })

export const putRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler =
  defineHandler({
    param: z.object({ group_slug: z.string(), repo_slug: z.string(), workspace: z.string() }),
    response: RepositoryGroupPermissionSchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugPermissionsConfigGroupsGroupSlugHandler =
  defineHandler({
    param: z.object({ group_slug: z.string(), repo_slug: z.string(), workspace: z.string() }),
  })

export const getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedRepositoryUserPermissionsSchema,
})

export const getRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler =
  defineHandler({
    param: z.object({ repo_slug: z.string(), selected_user_id: z.string(), workspace: z.string() }),
    response: RepositoryUserPermissionSchema,
  })

export const putRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler =
  defineHandler({
    param: z.object({ repo_slug: z.string(), selected_user_id: z.string(), workspace: z.string() }),
    response: RepositoryUserPermissionSchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugPermissionsConfigUsersSelectedUserIdHandler =
  defineHandler({
    param: z.object({ repo_slug: z.string(), selected_user_id: z.string(), workspace: z.string() }),
  })

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  query: z.object({ name: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesIndexHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  response: PaginatedPipelineCachesSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), cache_uuid: z.string() }),
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigCachesCacheUuidContentUriHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), cache_uuid: z.string() }),
    response: PipelineCacheContentUriSchema,
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesIndexHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  response: PaginatedPipelinesSchema,
})

export const postRepositoriesWorkspaceRepoSlugPipelinesIndexHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  json: PipelineSchema,
  response: PipelineSchema,
})

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string(), pipeline_uuid: z.string() }),
  response: PipelineSchema,
})

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsIndexHandler = defineHandler(
  {
    param: z.object({ workspace: z.string(), repo_slug: z.string(), pipeline_uuid: z.string() }),
    response: PaginatedPipelineStepsSchema,
  },
)

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      pipeline_uuid: z.string(),
      step_uuid: z.string(),
    }),
    response: PipelineStepSchema,
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      pipeline_uuid: z.string(),
      step_uuid: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidLogsLogUuidHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      pipeline_uuid: z.string(),
      step_uuid: z.string(),
      log_uuid: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      pipeline_uuid: z.string(),
      step_uuid: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      pipeline_uuid: z.string(),
      step_uuid: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStepsStepUuidTestReportsTestCasesTestCaseUuidTestCaseReasonsHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      pipeline_uuid: z.string(),
      step_uuid: z.string(),
      test_case_uuid: z.string(),
    }),
  })

export const postRepositoriesWorkspaceRepoSlugPipelinesPipelineUuidStopPipelineHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), pipeline_uuid: z.string() }),
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  response: PipelinesConfigSchema,
})

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  json: PipelinesConfigSchema,
  response: PipelinesConfigSchema,
})

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigBuildNumberHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  json: PipelineBuildNumberSchema,
  response: PipelineBuildNumberSchema,
})

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesIndexHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  response: PaginatedPipelineSchedulesSchema,
})

export const postRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesIndexHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  json: PipelineScheduleSchema,
  response: PipelineScheduleSchema,
})

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }),
    response: PipelineScheduleSchema,
  })

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }),
    json: PipelineScheduleSchema,
    response: PipelineScheduleSchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }),
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSchedulesScheduleUuidExecutionsIndexHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), schedule_uuid: z.string() }),
    response: PaginatedPipelineScheduleExecutionsSchema,
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  response: PipelineSshKeyPairSchema,
})

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  json: PipelineSshKeyPairSchema,
  response: PipelineSshKeyPairSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKeyPairHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsIndexHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string() }),
    response: PaginatedPipelineKnownHostsSchema,
  })

export const postRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsIndexHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string() }),
    json: PipelineKnownHostSchema,
    response: PipelineKnownHostSchema,
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), known_host_uuid: z.string() }),
    response: PipelineKnownHostSchema,
  })

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), known_host_uuid: z.string() }),
    json: PipelineKnownHostSchema,
    response: PipelineKnownHostSchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigSshKnownHostsKnownHostUuidHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), known_host_uuid: z.string() }),
  })

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesIndexHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  response: PaginatedPipelineVariablesSchema,
})

export const postRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesIndexHandler = defineHandler({
  param: z.object({ workspace: z.string(), repo_slug: z.string() }),
  json: PipelineVariableSchema,
  response: PipelineVariableSchema,
})

export const getRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), variable_uuid: z.string() }),
    response: PipelineVariableSchema,
  })

export const putRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), variable_uuid: z.string() }),
    json: PipelineVariableSchema,
    response: PipelineVariableSchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugPipelinesConfigVariablesVariableUuidHandler =
  defineHandler({
    param: z.object({ workspace: z.string(), repo_slug: z.string(), variable_uuid: z.string() }),
  })

export const getRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    repo_slug: z.string(),
    app_key: z.string(),
    property_name: z.string(),
  }),
  response: ApplicationPropertySchema,
})

export const putRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler = defineHandler({
  param: z.object({
    workspace: z.string(),
    repo_slug: z.string(),
    app_key: z.string(),
    property_name: z.string(),
  }),
  json: ApplicationPropertySchema,
})

export const deleteRepositoriesWorkspaceRepoSlugPropertiesAppKeyPropertyNameHandler = defineHandler(
  {
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      app_key: z.string(),
      property_name: z.string(),
    }),
  },
)

export const getRepositoriesWorkspaceRepoSlugPullrequestsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ state: z.enum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED']).exactOptional() }),
  response: PaginatedPullrequestsSchema,
})

export const postRepositoriesWorkspaceRepoSlugPullrequestsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  json: PullrequestSchema,
  response: PullrequestSchema,
})

export const getRepositoriesWorkspaceRepoSlugPullrequestsActivityHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdHandler = defineHandler({
  param: z.object({
    pull_request_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  response: PullrequestSchema,
})

export const putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdHandler = defineHandler({
  param: z.object({
    pull_request_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  json: PullrequestSchema,
  response: PullrequestSchema,
})

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdActivityHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
  })

export const postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
    response: ParticipantSchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdApproveHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
    response: PaginatedPullrequestCommentsSchema,
  })

export const postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
    json: PullrequestCommentSchema,
    response: PullrequestCommentSchema,
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler =
  defineHandler({
    param: z.object({
      comment_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
    response: PullrequestCommentSchema,
  })

export const putRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler =
  defineHandler({
    param: z.object({
      comment_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
    json: PullrequestCommentSchema,
    response: PullrequestCommentSchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommentsCommentIdHandler =
  defineHandler({
    param: z.object({
      comment_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdCommitsHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
  })

export const postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDeclineHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
    response: PullrequestSchema,
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffHandler = defineHandler({
  param: z.object({
    pull_request_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
})

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdDiffstatHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
  })

export const postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeHandler = defineHandler(
  {
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
    query: z.object({ async: z.stringbool().exactOptional() }),
    json: PullrequestMergeParametersSchema,
    response: PullrequestSchema,
  },
)

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdMergeTaskStatusTaskIdHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      task_id: z.string(),
      workspace: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdPatchHandler = defineHandler({
  param: z.object({
    pull_request_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
})

export const postRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
    response: ParticipantSchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdRequestChangesHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullRequestIdStatusesHandler =
  defineHandler({
    param: z.object({
      pull_request_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      repo_slug: z.string(),
      workspace: z.string(),
    }),
    query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
    response: PaginatedCommitstatusesSchema,
  })

export const getRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      pullrequest_id: z.string(),
      app_key: z.string(),
      property_name: z.string(),
    }),
    response: ApplicationPropertySchema,
  })

export const putRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      pullrequest_id: z.string(),
      app_key: z.string(),
      property_name: z.string(),
    }),
    json: ApplicationPropertySchema,
  })

export const deleteRepositoriesWorkspaceRepoSlugPullrequestsPullrequestIdPropertiesAppKeyPropertyNameHandler =
  defineHandler({
    param: z.object({
      workspace: z.string(),
      repo_slug: z.string(),
      pullrequest_id: z.string(),
      app_key: z.string(),
      property_name: z.string(),
    }),
  })

export const getRepositoriesWorkspaceRepoSlugRefsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
  response: PaginatedRefsSchema,
})

export const getRepositoriesWorkspaceRepoSlugRefsBranchesHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
  response: PaginatedBranchesSchema,
})

export const postRepositoriesWorkspaceRepoSlugRefsBranchesHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: BranchSchema,
})

export const getRepositoriesWorkspaceRepoSlugRefsBranchesNameHandler = defineHandler({
  param: z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: BranchSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugRefsBranchesNameHandler = defineHandler({
  param: z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugRefsTagsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
  response: PaginatedTagsSchema,
})

export const postRepositoriesWorkspaceRepoSlugRefsTagsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  json: TagSchema,
  response: TagSchema,
})

export const getRepositoriesWorkspaceRepoSlugRefsTagsNameHandler = defineHandler({
  param: z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }),
  response: TagSchema,
})

export const deleteRepositoriesWorkspaceRepoSlugRefsTagsNameHandler = defineHandler({
  param: z.object({ name: z.string(), repo_slug: z.string(), workspace: z.string() }),
})

export const getRepositoriesWorkspaceRepoSlugSrcHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ format: z.literal('meta').exactOptional() }),
  response: PaginatedTreeentriesSchema,
})

export const postRepositoriesWorkspaceRepoSlugSrcHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  query: z.object({
    message: z.string().exactOptional(),
    author: z.string().exactOptional(),
    parents: z.string().exactOptional(),
    files: z.string().exactOptional(),
    branch: z.string().exactOptional(),
  }),
})

export const getRepositoriesWorkspaceRepoSlugSrcCommitPathHandler = defineHandler({
  param: z.object({
    commit: z.string(),
    path: z.string(),
    repo_slug: z.string(),
    workspace: z.string(),
  }),
  query: z.object({
    format: z.enum(['meta', 'rendered']).exactOptional(),
    q: z.string().exactOptional(),
    sort: z.string().exactOptional(),
    max_depth: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PaginatedTreeentriesSchema,
})

export const getRepositoriesWorkspaceRepoSlugVersionsHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedVersionsSchema,
})

export const getRepositoriesWorkspaceRepoSlugVersionsVersionIdHandler = defineHandler({
  param: z.object({
    repo_slug: z.string(),
    version_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    workspace: z.string(),
  }),
  response: VersionSchema,
})

export const getRepositoriesWorkspaceRepoSlugWatchersHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  response: PaginatedAccountsSchema,
})

export const getSnippetsHandler = defineHandler({
  query: z.object({ role: z.enum(['owner', 'contributor', 'member']).exactOptional() }),
  response: PaginatedSnippetsSchema,
})

export const postSnippetsHandler = defineHandler({ json: SnippetSchema, response: SnippetSchema })

export const getSnippetsWorkspaceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ role: z.enum(['owner', 'contributor', 'member']).exactOptional() }),
  response: PaginatedSnippetsSchema,
})

export const postSnippetsWorkspaceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: SnippetSchema,
  response: SnippetSchema,
})

export const getSnippetsWorkspaceEncodedIdHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), workspace: z.string() }),
  response: SnippetSchema,
})

export const putSnippetsWorkspaceEncodedIdHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), workspace: z.string() }),
  response: SnippetSchema,
})

export const deleteSnippetsWorkspaceEncodedIdHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), workspace: z.string() }),
})

export const getSnippetsWorkspaceEncodedIdCommentsHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), workspace: z.string() }),
  response: PaginatedSnippetCommentsSchema,
})

export const postSnippetsWorkspaceEncodedIdCommentsHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), workspace: z.string() }),
  json: SnippetCommentSchema,
  response: SnippetCommentSchema,
})

export const getSnippetsWorkspaceEncodedIdCommentsCommentIdHandler = defineHandler({
  param: z.object({
    comment_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    encoded_id: z.string(),
    workspace: z.string(),
  }),
  response: SnippetCommentSchema,
})

export const putSnippetsWorkspaceEncodedIdCommentsCommentIdHandler = defineHandler({
  param: z.object({
    comment_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    encoded_id: z.string(),
    workspace: z.string(),
  }),
  json: SnippetCommentSchema,
  response: SnippetCommentSchema,
})

export const deleteSnippetsWorkspaceEncodedIdCommentsCommentIdHandler = defineHandler({
  param: z.object({
    comment_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    encoded_id: z.string(),
    workspace: z.string(),
  }),
})

export const getSnippetsWorkspaceEncodedIdCommitsHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), workspace: z.string() }),
  response: PaginatedSnippetCommitSchema,
})

export const getSnippetsWorkspaceEncodedIdCommitsRevisionHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), revision: z.string(), workspace: z.string() }),
  response: SnippetCommitSchema,
})

export const getSnippetsWorkspaceEncodedIdFilesPathHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), path: z.string(), workspace: z.string() }),
})

export const getSnippetsWorkspaceEncodedIdWatchHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), workspace: z.string() }),
})

export const putSnippetsWorkspaceEncodedIdWatchHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), workspace: z.string() }),
})

export const deleteSnippetsWorkspaceEncodedIdWatchHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), workspace: z.string() }),
})

export const getSnippetsWorkspaceEncodedIdWatchersHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), workspace: z.string() }),
  response: PaginatedAccountsSchema,
})

export const getSnippetsWorkspaceEncodedIdNodeIdHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), node_id: z.string(), workspace: z.string() }),
  response: SnippetSchema,
})

export const putSnippetsWorkspaceEncodedIdNodeIdHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), node_id: z.string(), workspace: z.string() }),
  response: SnippetSchema,
})

export const deleteSnippetsWorkspaceEncodedIdNodeIdHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), node_id: z.string(), workspace: z.string() }),
})

export const getSnippetsWorkspaceEncodedIdNodeIdFilesPathHandler = defineHandler({
  param: z.object({
    encoded_id: z.string(),
    node_id: z.string(),
    path: z.string(),
    workspace: z.string(),
  }),
})

export const getSnippetsWorkspaceEncodedIdRevisionDiffHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), revision: z.string(), workspace: z.string() }),
  query: z.object({ path: z.string().exactOptional() }),
})

export const getSnippetsWorkspaceEncodedIdRevisionPatchHandler = defineHandler({
  param: z.object({ encoded_id: z.string(), revision: z.string(), workspace: z.string() }),
})

export const getTeamsUsernamePipelinesConfigVariablesIndexHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: PaginatedPipelineVariablesSchema,
})

export const postTeamsUsernamePipelinesConfigVariablesIndexHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: PipelineVariableSchema,
  response: PipelineVariableSchema,
})

export const getTeamsUsernamePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: z.object({ username: z.string(), variable_uuid: z.string() }),
  response: PipelineVariableSchema,
})

export const putTeamsUsernamePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: z.object({ username: z.string(), variable_uuid: z.string() }),
  json: PipelineVariableSchema,
  response: PipelineVariableSchema,
})

export const deleteTeamsUsernamePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: z.object({ username: z.string(), variable_uuid: z.string() }),
})

export const getTeamsUsernameSearchCodeHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    search_query: z.string(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pagelen: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: SearchResultPageSchema,
})

export const getUserHandler = defineHandler({ response: AccountSchema })

export const getUserEmailsHandler = defineHandler({})

export const getUserEmailsEmailHandler = defineHandler({ param: z.object({ email: z.string() }) })

export const getUserPermissionsRepositoriesHandler = defineHandler({
  query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
  response: PaginatedRepositoryPermissionsSchema,
})

export const getUserPermissionsWorkspacesHandler = defineHandler({
  query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
  response: PaginatedWorkspaceMembershipsSchema,
})

export const getUsersSelectedUserHandler = defineHandler({
  param: z.object({ selected_user: z.string() }),
  response: AccountSchema,
})

export const getUsersSelectedUserPipelinesConfigVariablesIndexHandler = defineHandler({
  param: z.object({ selected_user: z.string() }),
  response: PaginatedPipelineVariablesSchema,
})

export const postUsersSelectedUserPipelinesConfigVariablesIndexHandler = defineHandler({
  param: z.object({ selected_user: z.string() }),
  json: PipelineVariableSchema,
  response: PipelineVariableSchema,
})

export const getUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: z.object({ selected_user: z.string(), variable_uuid: z.string() }),
  response: PipelineVariableSchema,
})

export const putUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: z.object({ selected_user: z.string(), variable_uuid: z.string() }),
  json: PipelineVariableSchema,
  response: PipelineVariableSchema,
})

export const deleteUsersSelectedUserPipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: z.object({ selected_user: z.string(), variable_uuid: z.string() }),
})

export const getUsersSelectedUserPropertiesAppKeyPropertyNameHandler = defineHandler({
  param: z.object({ selected_user: z.string(), app_key: z.string(), property_name: z.string() }),
  response: ApplicationPropertySchema,
})

export const putUsersSelectedUserPropertiesAppKeyPropertyNameHandler = defineHandler({
  param: z.object({ selected_user: z.string(), app_key: z.string(), property_name: z.string() }),
  json: ApplicationPropertySchema,
})

export const deleteUsersSelectedUserPropertiesAppKeyPropertyNameHandler = defineHandler({
  param: z.object({ selected_user: z.string(), app_key: z.string(), property_name: z.string() }),
})

export const getUsersSelectedUserSearchCodeHandler = defineHandler({
  param: z.object({ selected_user: z.string() }),
  query: z.object({
    search_query: z.string(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pagelen: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: SearchResultPageSchema,
})

export const getUsersSelectedUserSshKeysHandler = defineHandler({
  param: z.object({ selected_user: z.string() }),
  response: PaginatedSshUserKeysSchema,
})

export const postUsersSelectedUserSshKeysHandler = defineHandler({
  param: z.object({ selected_user: z.string() }),
  json: SshAccountKeySchema,
  response: SshAccountKeySchema,
})

export const getUsersSelectedUserSshKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.string(), selected_user: z.string() }),
  response: SshAccountKeySchema,
})

export const putUsersSelectedUserSshKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.string(), selected_user: z.string() }),
  json: SshAccountKeySchema,
  response: SshAccountKeySchema,
})

export const deleteUsersSelectedUserSshKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.string(), selected_user: z.string() }),
})

export const getWorkspacesHandler = defineHandler({
  query: z.object({
    role: z.enum(['owner', 'collaborator', 'member']).exactOptional(),
    q: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: PaginatedWorkspacesSchema,
})

export const getWorkspacesWorkspaceHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: WorkspaceSchema,
})

export const getWorkspacesWorkspaceHooksHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: PaginatedWebhookSubscriptionsSchema,
})

export const postWorkspacesWorkspaceHooksHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: WebhookSubscriptionSchema,
})

export const getWorkspacesWorkspaceHooksUidHandler = defineHandler({
  param: z.object({ uid: z.string(), workspace: z.string() }),
  response: WebhookSubscriptionSchema,
})

export const putWorkspacesWorkspaceHooksUidHandler = defineHandler({
  param: z.object({ uid: z.string(), workspace: z.string() }),
  response: WebhookSubscriptionSchema,
})

export const deleteWorkspacesWorkspaceHooksUidHandler = defineHandler({
  param: z.object({ uid: z.string(), workspace: z.string() }),
})

export const getWorkspacesWorkspaceMembersHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: PaginatedWorkspaceMembershipsSchema,
})

export const getWorkspacesWorkspaceMembersMemberHandler = defineHandler({
  param: z.object({ member: z.string(), workspace: z.string() }),
  response: WorkspaceMembershipSchema,
})

export const getWorkspacesWorkspacePermissionsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ q: z.string().exactOptional() }),
  response: PaginatedWorkspaceMembershipsSchema,
})

export const getWorkspacesWorkspacePermissionsRepositoriesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
  response: PaginatedRepositoryPermissionsSchema,
})

export const getWorkspacesWorkspacePermissionsRepositoriesRepoSlugHandler = defineHandler({
  param: z.object({ repo_slug: z.string(), workspace: z.string() }),
  query: z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
  response: PaginatedRepositoryPermissionsSchema,
})

export const getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfigurationHandler =
  defineHandler({ param: z.object({ workspace: z.string() }) })

export const getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJsonHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
})

export const getWorkspacesWorkspacePipelinesConfigVariablesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: PaginatedPipelineVariablesSchema,
})

export const postWorkspacesWorkspacePipelinesConfigVariablesHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: PipelineVariableSchema,
  response: PipelineVariableSchema,
})

export const getWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: z.object({ workspace: z.string(), variable_uuid: z.string() }),
  response: PipelineVariableSchema,
})

export const putWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: z.object({ workspace: z.string(), variable_uuid: z.string() }),
  json: PipelineVariableSchema,
  response: PipelineVariableSchema,
})

export const deleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuidHandler = defineHandler({
  param: z.object({ workspace: z.string(), variable_uuid: z.string() }),
})

export const getWorkspacesWorkspaceProjectsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  response: PaginatedProjectsSchema,
})

export const postWorkspacesWorkspaceProjectsHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  json: ProjectSchema,
  response: ProjectSchema,
})

export const getWorkspacesWorkspaceProjectsProjectKeyHandler = defineHandler({
  param: z.object({ project_key: z.string(), workspace: z.string() }),
  response: ProjectSchema,
})

export const putWorkspacesWorkspaceProjectsProjectKeyHandler = defineHandler({
  param: z.object({ project_key: z.string(), workspace: z.string() }),
  json: ProjectSchema,
  response: ProjectSchema,
})

export const deleteWorkspacesWorkspaceProjectsProjectKeyHandler = defineHandler({
  param: z.object({ project_key: z.string(), workspace: z.string() }),
})

export const getWorkspacesWorkspaceProjectsProjectKeyBranchingModelHandler = defineHandler({
  param: z.object({ project_key: z.string(), workspace: z.string() }),
  response: ProjectBranchingModelSchema,
})

export const getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsHandler = defineHandler({
  param: z.object({ project_key: z.string(), workspace: z.string() }),
  response: BranchingModelSettingsSchema,
})

export const putWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettingsHandler = defineHandler({
  param: z.object({ project_key: z.string(), workspace: z.string() }),
  response: BranchingModelSettingsSchema,
})

export const getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersHandler = defineHandler({
  param: z.object({ project_key: z.string(), workspace: z.string() }),
  response: PaginatedDefaultReviewerAndTypeSchema,
})

export const getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler =
  defineHandler({
    param: z.object({ project_key: z.string(), selected_user: z.string(), workspace: z.string() }),
    response: UserSchema,
  })

export const putWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler =
  defineHandler({
    param: z.object({ project_key: z.string(), selected_user: z.string(), workspace: z.string() }),
    response: UserSchema,
  })

export const deleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUserHandler =
  defineHandler({
    param: z.object({ project_key: z.string(), selected_user: z.string(), workspace: z.string() }),
  })

export const getWorkspacesWorkspaceProjectsProjectKeyDeployKeysHandler = defineHandler({
  param: z.object({ project_key: z.string(), workspace: z.string() }),
  response: PaginatedProjectDeployKeysSchema,
})

export const postWorkspacesWorkspaceProjectsProjectKeyDeployKeysHandler = defineHandler({
  param: z.object({ project_key: z.string(), workspace: z.string() }),
  response: ProjectDeployKeySchema,
})

export const getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.string(), project_key: z.string(), workspace: z.string() }),
  response: ProjectDeployKeySchema,
})

export const deleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyIdHandler = defineHandler({
  param: z.object({ key_id: z.string(), project_key: z.string(), workspace: z.string() }),
})

export const getWorkspacesWorkspaceSearchCodeHandler = defineHandler({
  param: z.object({ workspace: z.string() }),
  query: z.object({
    search_query: z.string(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    pagelen: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: SearchResultPageSchema,
})
