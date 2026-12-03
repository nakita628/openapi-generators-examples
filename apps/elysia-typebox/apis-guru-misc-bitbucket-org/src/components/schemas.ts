import { t } from 'elysia'

export const ObjectSchema = t.Object(
  { type: t.String() },
  {
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export const LinkSchema = t.Object(
  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
  {
    additionalProperties: false,
    title: 'Link',
    description: 'A link to a resource related to this object.',
  },
)

export const AccountLinksSchema = t.Object(
  { avatar: t.Optional(LinkSchema) },
  { title: 'Account Links', description: 'Links related to an Account.' },
)

export const AccountSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      created_on: t.Optional(t.Date()),
      display_name: t.Optional(t.String()),
      links: t.Optional(AccountLinksSchema),
      username: t.Optional(t.String({ pattern: '^[a-zA-Z0-9_\\-]+$' })),
      uuid: t.Optional(t.String()),
    },
    { title: 'Account', description: 'An account object.' },
  ),
])

export const AppUserSchema = t.Intersect([
  AccountSchema,
  t.Object(
    {
      account_id: t.Optional(t.String({ description: "The user's Atlassian account ID." })),
      account_status: t.Optional(
        t.String({
          description:
            'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
        }),
      ),
      kind: t.Optional(t.String({ description: 'The kind of App User.' })),
    },
    { title: 'App User', description: 'An app user object.' },
  ),
])

export const ApplicationPropertySchema = t.Object(
  {
    _attributes: t.Optional(t.Array(t.UnionEnum(['public', 'read_only'], { default: undefined }))),
  },
  {
    title: 'Application Property',
    description:
      'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
  },
)

export const AuthorSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      raw: t.Optional(
        t.String({
          description:
            'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
        }),
      ),
      user: t.Optional(AccountSchema),
    },
    { title: 'Author', description: 'The author of a change in a repository' },
  ),
])

export const BaseCommitSchema = t.Recursive((Self) =>
  t.Intersect([
    ObjectSchema,
    t.Object(
      {
        author: t.Optional(AuthorSchema),
        date: t.Optional(t.Date()),
        hash: t.Optional(t.String({ pattern: '[0-9a-f]{7,}?' })),
        message: t.Optional(t.String()),
        parents: t.Optional(t.Array(Self, { minItems: 0 })),
        summary: t.Optional(
          t.Object(
            {
              html: t.Optional(t.String({ description: "The user's content rendered as HTML." })),
              markup: t.Optional(
                t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                  description:
                    'The type of markup language the raw content is to be interpreted in.',
                  default: undefined,
                }),
              ),
              raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
            },
            { additionalProperties: false },
          ),
        ),
      },
      {
        title: 'Base Commit',
        description: 'The common base type for both repository and snippet commits.',
      },
    ),
  ]),
)

export const ParticipantSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      approved: t.Optional(t.Boolean()),
      participated_on: t.Optional(
        t.Date({
          description:
            "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
        }),
      ),
      role: t.Optional(t.UnionEnum(['PARTICIPANT', 'REVIEWER'], { default: undefined })),
      state: t.Optional(t.Union([t.Literal('approved'), t.Literal('changes_requested'), t.Null()])),
      user: t.Optional(AccountSchema),
    },
    {
      title: 'Participant',
      description: "Object describing a user's role on resources like commits or pull requests.",
    },
  ),
])

export const TeamLinksSchema = t.Intersect([
  AccountLinksSchema,
  t.Object(
    {
      html: t.Optional(LinkSchema),
      members: t.Optional(LinkSchema),
      projects: t.Optional(LinkSchema),
      repositories: t.Optional(LinkSchema),
      self: t.Optional(LinkSchema),
    },
    { title: 'Team Links', description: 'Links related to a Team.' },
  ),
])

export const TeamSchema = t.Intersect([
  AccountSchema,
  t.Object(
    { links: t.Optional(TeamLinksSchema) },
    { title: 'Team', description: 'A team object.' },
  ),
])

export const ProjectSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      created_on: t.Optional(t.Date()),
      description: t.Optional(t.String()),
      has_publicly_visible_repos: t.Optional(
        t.Boolean({
          description:
            '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
        }),
      ),
      is_private: t.Optional(
        t.Boolean({
          description:
            '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
        }),
      ),
      key: t.Optional(t.String({ description: "The project's key." })),
      links: t.Optional(
        t.Object(
          {
            avatar: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      name: t.Optional(t.String({ description: 'The name of the project.' })),
      owner: t.Optional(TeamSchema),
      updated_on: t.Optional(t.Date()),
      uuid: t.Optional(t.String({ description: "The project's immutable id." })),
    },
    {
      title: 'Project',
      description:
        'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
    },
  ),
])

const RepositoryModule = t.Module({
  repository: t.Intersect([
    ObjectSchema,
    t.Object(
      {
        created_on: t.Optional(t.Date()),
        description: t.Optional(t.String()),
        fork_policy: t.Optional(
          t.UnionEnum(['allow_forks', 'no_public_forks', 'no_forks'], {
            description:
              '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
            default: undefined,
          }),
        ),
        full_name: t.Optional(
          t.String({
            description:
              'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
          }),
        ),
        has_issues: t.Optional(t.Boolean()),
        has_wiki: t.Optional(t.Boolean()),
        is_private: t.Optional(t.Boolean()),
        language: t.Optional(t.String()),
        links: t.Optional(
          t.Object(
            {
              avatar: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              clone: t.Optional(
                t.Array(
                  t.Object(
                    { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                    {
                      additionalProperties: false,
                      title: 'Link',
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              ),
              commits: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              downloads: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              forks: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              hooks: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              pullrequests: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              watchers: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        mainbranch: t.Optional(t.Ref('branch')),
        name: t.Optional(t.String()),
        owner: t.Optional(AccountSchema),
        parent: t.Optional(t.Ref('repository')),
        project: t.Optional(ProjectSchema),
        scm: t.Optional(t.Literal('git')),
        size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        updated_on: t.Optional(t.Date()),
        uuid: t.Optional(
          t.String({
            description:
              "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
          }),
        ),
      },
      { title: 'Repository', description: 'A Bitbucket repository.' },
    ),
  ]),
  commit: t.Intersect([
    BaseCommitSchema,
    t.Object(
      {
        participants: t.Optional(t.Array(ParticipantSchema, { minItems: 0 })),
        repository: t.Optional(t.Ref('repository')),
      },
      { title: 'Commit', description: 'A repository commit object.' },
    ),
  ]),
  ref: t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            commits: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      name: t.Optional(t.String({ description: 'The name of the ref.' })),
      target: t.Optional(t.Ref('commit')),
      type: t.String(),
    },
    { title: 'Ref', description: 'A ref object, representing a branch or tag in a repository.' },
  ),
  branch: t.Intersect([
    t.Ref('ref'),
    t.Object(
      {
        default_merge_strategy: t.Optional(
          t.String({
            description: 'The default merge strategy for pull requests targeting this branch.',
          }),
        ),
        merge_strategies: t.Optional(
          t.Array(t.UnionEnum(['merge_commit', 'squash', 'fast_forward'], { default: undefined }), {
            description: 'Available merge strategies for pull requests targeting this branch.',
          }),
        ),
      },
      { title: 'Branch', description: 'A branch object, representing a branch in a repository.' },
    ),
  ]),
})

export const RepositorySchema = RepositoryModule.Import('repository')

export const CommitSchema = RepositoryModule.Import('commit')

export const RefSchema = RepositoryModule.Import('ref')

export const BranchSchema = RepositoryModule.Import('branch')

export const BranchingModelSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      branch_types: t.Optional(
        t.Array(
          t.Object(
            {
              kind: t.UnionEnum(['feature', 'bugfix', 'release', 'hotfix'], {
                description: 'The kind of branch.',
                default: undefined,
              }),
              prefix: t.String({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
              }),
            },
            { additionalProperties: false },
          ),
          { minItems: 0, maxItems: 4, uniqueItems: true, description: 'The active branch types.' },
        ),
      ),
      development: t.Optional(
        t.Object(
          {
            branch: t.Optional(BranchSchema),
            name: t.String({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
      production: t.Optional(
        t.Object(
          {
            branch: t.Optional(BranchSchema),
            name: t.String({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { title: 'Branching Model', description: "A repository's branching model" },
  ),
])

export const BranchingModelSettingsSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      branch_types: t.Optional(
        t.Array(
          t.Object(
            {
              enabled: t.Optional(
                t.Boolean({
                  description:
                    'Whether the branch type is enabled or not. A disabled branch type may contain an invalid `prefix`.',
                }),
              ),
              kind: t.UnionEnum(['feature', 'bugfix', 'release', 'hotfix'], {
                description: 'The kind of the branch type.',
                default: undefined,
              }),
              prefix: t.Optional(
                t.String({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The `prefix` of an enabled branch type must be a valid branch prefix.Additionally, it cannot be blank, empty or `null`. The `prefix` for a disabled branch type can be empty or invalid.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
          { minItems: 0, maxItems: 4, uniqueItems: true },
        ),
      ),
      development: t.Optional(
        t.Object(
          {
            is_valid: t.Optional(
              t.Boolean({
                description:
                  'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
              }),
            ),
            name: t.Optional(
              t.String({
                description:
                  'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
              }),
            ),
            use_mainbranch: t.Optional(
              t.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      production: t.Optional(
        t.Object(
          {
            enabled: t.Optional(
              t.Boolean({ description: 'Indicates if branch is enabled or not.' }),
            ),
            is_valid: t.Optional(
              t.Boolean({
                description:
                  'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
              }),
            ),
            name: t.Optional(
              t.String({
                description:
                  'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
              }),
            ),
            use_mainbranch: t.Optional(
              t.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { title: 'Branching Model Settings', description: "A repository's branching model settings" },
  ),
])

export const WorkspaceSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      created_on: t.Optional(t.Date()),
      is_private: t.Optional(
        t.Boolean({
          description:
            'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
        }),
      ),
      links: t.Optional(
        t.Object(
          {
            avatar: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            members: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            owners: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            projects: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            repositories: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            snippets: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      name: t.Optional(t.String({ description: 'The name of the workspace.' })),
      slug: t.Optional(
        t.String({ description: 'The short label that identifies this workspace.' }),
      ),
      updated_on: t.Optional(t.Date()),
      uuid: t.Optional(t.String({ description: "The workspace's immutable id." })),
    },
    {
      title: 'Workspace',
      description:
        'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
    },
  ),
])

export const GroupSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      full_slug: t.Optional(
        t.String({
          description:
            "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
        }),
      ),
      links: t.Optional(
        t.Object(
          {
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      name: t.Optional(t.String()),
      owner: t.Optional(AccountSchema),
      slug: t.Optional(
        t.String({
          description:
            'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
        }),
      ),
      workspace: t.Optional(WorkspaceSchema),
    },
    { title: 'Group', description: 'A group object' },
  ),
])

export const BranchrestrictionSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      groups: t.Optional(t.Array(GroupSchema, { minItems: 0 })),
      users: t.Optional(t.Array(AccountSchema, { minItems: 0 })),
    },
    { title: 'Branch Restriction', description: 'A branch restriction rule.' },
  ),
])

export const CommentSchema = t.Recursive((Self) =>
  t.Intersect([
    ObjectSchema,
    t.Object(
      {
        content: t.Optional(
          t.Object(
            {
              html: t.Optional(t.String({ description: "The user's content rendered as HTML." })),
              markup: t.Optional(
                t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                  description:
                    'The type of markup language the raw content is to be interpreted in.',
                  default: undefined,
                }),
              ),
              raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
            },
            { additionalProperties: false },
          ),
        ),
        created_on: t.Optional(t.Date()),
        deleted: t.Optional(t.Boolean()),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        inline: t.Optional(
          t.Object(
            {
              from: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description: "The comment's anchor line in the old version of the file.",
                }),
              ),
              path: t.String({ description: 'The path of the file this comment is anchored to.' }),
              to: t.Optional(
                t.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description:
                    "The comment's anchor line in the new version of the file. If the 'from' line is also provided, this value will be removed.",
                }),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        links: t.Optional(
          t.Object(
            {
              code: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: t.Optional(
                t.Object(
                  { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                  {
                    additionalProperties: false,
                    title: 'Link',
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        parent: t.Optional(Self),
        updated_on: t.Optional(t.Date()),
        user: t.Optional(AccountSchema),
      },
      {
        title: 'Comment',
        description:
          'The base type for all comments. This type should be considered abstract. Each of the "commentable" resources defines its own subtypes (e.g. `issue_comment`).',
      },
    ),
  ]),
)

export const CommitCommentSchema = t.Intersect([
  CommentSchema,
  t.Object(
    { commit: t.Optional(CommitSchema) },
    { title: 'Commit Comment', description: 'A commit comment.' },
  ),
])

export const CommitFileSchema = t.Object(
  {
    attributes: t.Optional(
      t.UnionEnum(['link', 'executable', 'subrepository', 'binary', 'lfs'], { default: undefined }),
    ),
    commit: t.Optional(CommitSchema),
    escaped_path: t.Optional(
      t.String({
        description:
          'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
      }),
    ),
    path: t.Optional(t.String({ description: 'The path in the repository' })),
    type: t.String(),
  },
  {
    title: 'Commit File',
    description: 'A file object, representing a file at a commit in a repository',
  },
)

export const CommitstatusSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      created_on: t.Optional(t.Date()),
      description: t.Optional(
        t.String({ description: 'A description of the build (e.g. "Unit tests in Bamboo")' }),
      ),
      key: t.Optional(
        t.String({
          description:
            'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
        }),
      ),
      links: t.Optional(
        t.Object(
          {
            commit: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      name: t.Optional(
        t.String({ description: 'An identifier for the build itself, e.g. BB-DEPLOY-1' }),
      ),
      refname: t.Optional(
        t.String({
          description:
            '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
        }),
      ),
      state: t.Optional(
        t.UnionEnum(['INPROGRESS', 'SUCCESSFUL', 'STOPPED', 'FAILED'], {
          description: 'Provides some indication of the status of this commit',
          default: undefined,
        }),
      ),
      updated_on: t.Optional(t.Date()),
      url: t.Optional(
        t.String({
          description:
            'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
        }),
      ),
      uuid: t.Optional(t.String({ description: "The commit status' id." })),
    },
    { title: 'Commit Status', description: 'A commit status object.' },
  ),
])

export const ComponentSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      name: t.Optional(t.String()),
    },
    { title: 'Component', description: "A component as defined in a repository's issue tracker." },
  ),
])

export const DdevReportSchema = t.Intersect([
  ObjectSchema,
  t.Object({}, { description: 'A report for a commit.' }),
])

export const UserLinksSchema = t.Intersect([
  AccountLinksSchema,
  t.Object(
    {
      html: t.Optional(LinkSchema),
      repositories: t.Optional(LinkSchema),
      self: t.Optional(LinkSchema),
    },
    { title: 'User Links', description: 'Links related to a User.' },
  ),
])

export const UserSchema = t.Intersect([
  AccountSchema,
  t.Object(
    {
      account_id: t.Optional(t.String({ description: "The user's Atlassian account ID." })),
      account_status: t.Optional(
        t.String({
          description:
            'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
        }),
      ),
      has_2fa_enabled: t.Optional(t.Boolean()),
      is_staff: t.Optional(t.Boolean()),
      links: t.Optional(UserLinksSchema),
      nickname: t.Optional(
        t.String({
          description:
            'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
        }),
      ),
      website: t.Optional(t.String()),
    },
    { title: 'User', description: 'A user object.' },
  ),
])

export const DefaultReviewerAndTypeSchema = t.Object(
  { reviewer_type: t.Optional(t.String()), type: t.String(), user: t.Optional(UserSchema) },
  {
    title: 'Default Reviewer and Type',
    description: 'Object containing a user that is a default reviewer and the type of reviewer',
  },
)

export const DeployKeySchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      added_on: t.Optional(t.Date()),
      comment: t.Optional(
        t.String({ description: 'The comment parsed from the deploy key (if present)' }),
      ),
      key: t.Optional(t.String({ description: 'The deploy key value.' })),
      label: t.Optional(t.String({ description: 'The user-defined label for the deploy key' })),
      last_used: t.Optional(t.Date()),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      owner: t.Optional(AccountSchema),
      repository: t.Optional(RepositorySchema),
    },
    { title: 'Deploy Key', description: 'Represents deploy key for a repository.' },
  ),
])

export const DeploymentEnvironmentSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      name: t.Optional(t.String({ description: 'The name of the environment.' })),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the environment.' })),
    },
    { title: 'Deployment Environment', description: 'A Bitbucket Deployment Environment.' },
  ),
])

export const DeploymentReleaseSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      commit: t.Optional(CommitSchema),
      created_on: t.Optional(
        t.Date({ description: 'The timestamp when the release was created.' }),
      ),
      name: t.Optional(t.String({ description: 'The name of the release.' })),
      url: t.Optional(
        t.String({ format: 'uri', description: 'Link to the pipeline that produced the release.' }),
      ),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the release.' })),
    },
    { title: 'Deployment Release', description: 'A Bitbucket Deployment Release.' },
  ),
])

export const DeploymentStateSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Deployment State',
      description: 'The representation of the progress state of a deployment.',
    },
  ),
])

export const DeploymentSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      environment: t.Optional(DeploymentEnvironmentSchema),
      release: t.Optional(DeploymentReleaseSchema),
      state: t.Optional(DeploymentStateSchema),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the deployment.' })),
    },
    { title: 'Deployment', description: 'A Bitbucket Deployment.' },
  ),
])

export const DeploymentEnvironmentLockSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      environmentUuid: t.Optional(
        t.String({ description: 'The UUID identifying the environment.' }),
      ),
    },
    {
      title: 'Deployment Environment Lock',
      description: 'A Bitbucket Deployment Environment Lock.',
    },
  ),
])

export const DeploymentStateCompletedStatusSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    { title: 'Completed Deployment', description: 'The status of a completed deployment.' },
  ),
])

export const DeploymentStateCompletedSchema = t.Intersect([
  DeploymentStateSchema,
  t.Object(
    {
      completion_date: t.Optional(
        t.Date({ description: 'The timestamp when the deployment completed.' }),
      ),
      deployer: t.Optional(AccountSchema),
      name: t.Optional(
        t.Literal('COMPLETED', { description: 'The name of deployment state (COMPLETED).' }),
      ),
      start_date: t.Optional(
        t.Date({ description: 'The timestamp when the deployment was started.' }),
      ),
      status: t.Optional(DeploymentStateCompletedStatusSchema),
      url: t.Optional(t.String({ format: 'uri', description: 'Link to the deployment result.' })),
    },
    { description: 'A Bitbucket Deployment COMPLETED deployment state.' },
  ),
])

export const DeploymentStateCompletedStatusFailedSchema = t.Intersect([
  DeploymentStateCompletedStatusSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('FAILED', {
          description: 'The name of the completed deployment status (FAILED).',
        }),
      ),
    },
    { description: 'A FAILED completed deployment status.' },
  ),
])

export const DeploymentStateCompletedStatusStoppedSchema = t.Intersect([
  DeploymentStateCompletedStatusSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('STOPPED', {
          description: 'The name of the completed deployment status (STOPPED).',
        }),
      ),
    },
    { description: 'A STOPPED completed deployment status.' },
  ),
])

export const DeploymentStateCompletedStatusSuccessfulSchema = t.Intersect([
  DeploymentStateCompletedStatusSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('SUCCESSFUL', {
          description: 'The name of the completed deployment status (SUCCESSFUL).',
        }),
      ),
    },
    { description: 'A SUCCESSFUL completed deployment status.' },
  ),
])

export const DeploymentStateInProgressSchema = t.Intersect([
  DeploymentStateSchema,
  t.Object(
    {
      deployer: t.Optional(AccountSchema),
      name: t.Optional(
        t.Literal('IN_PROGRESS', { description: 'The name of deployment state (IN_PROGRESS).' }),
      ),
      start_date: t.Optional(
        t.Date({ description: 'The timestamp when the deployment was started.' }),
      ),
      url: t.Optional(t.String({ format: 'uri', description: 'Link to the deployment result.' })),
    },
    { description: 'A Bitbucket Deployment IN_PROGRESS deployment state.' },
  ),
])

export const DeploymentStateUndeployedSchema = t.Intersect([
  DeploymentStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('UNDEPLOYED', { description: 'The name of deployment state (UNDEPLOYED).' }),
      ),
      trigger_url: t.Optional(
        t.String({ format: 'uri', description: 'Link to trigger the deployment.' }),
      ),
    },
    { description: 'A Bitbucket Deployment UNDEPLOYED deployment state.' },
  ),
])

export const DeploymentVariableSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      key: t.Optional(t.String({ description: 'The unique name of the variable.' })),
      secured: t.Optional(
        t.Boolean({
          description:
            'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
        }),
      ),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the variable.' })),
      value: t.Optional(
        t.String({
          description: 'The value of the variable. If the variable is secured, this will be empty.',
        }),
      ),
    },
    { title: 'Deployment Variable', description: 'A Pipelines deployment variable.' },
  ),
])

export const DeploymentsDdevDeploymentEnvironmentSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      name: t.Optional(t.String({ description: 'The name of the environment.' })),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the environment.' })),
    },
    { title: 'Deployment Environment', description: 'A Bitbucket Deployment Environment.' },
  ),
])

export const DeploymentsDdevDeploymentEnvironmentLockSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      environmentUuid: t.Optional(
        t.String({ description: 'The UUID identifying the environment.' }),
      ),
    },
    {
      title: 'Deployment Environment Lock',
      description: 'A Bitbucket Deployment Environment Lock.',
    },
  ),
])

export const DeploymentsDdevPaginatedEnvironmentsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(DeploymentsDdevDeploymentEnvironmentSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { title: 'Paginated Deployment Environments', description: 'A paged list of environments' },
)

export const DeploymentsStgWestDeploymentEnvironmentSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      name: t.Optional(t.String({ description: 'The name of the environment.' })),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the environment.' })),
    },
    { title: 'Deployment Environment', description: 'A Bitbucket Deployment Environment.' },
  ),
])

export const DeploymentsStgWestDeploymentEnvironmentLockSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      environmentUuid: t.Optional(
        t.String({ description: 'The UUID identifying the environment.' }),
      ),
    },
    {
      title: 'Deployment Environment Lock',
      description: 'A Bitbucket Deployment Environment Lock.',
    },
  ),
])

export const DeploymentsStgWestPaginatedEnvironmentsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(DeploymentsStgWestDeploymentEnvironmentSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { title: 'Paginated Deployment Environments', description: 'A paged list of environments' },
)

export const DiffstatSchema = t.Object(
  {
    lines_added: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    lines_removed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    new: t.Optional(CommitFileSchema),
    old: t.Optional(CommitFileSchema),
    status: t.Optional(
      t.UnionEnum(['added', 'removed', 'modified', 'renamed'], { default: undefined }),
    ),
    type: t.String(),
  },
  {
    title: 'Diff Stat',
    description:
      'A diffstat object that includes a summary of changes made to a file between two commits.',
  },
)

export const EffectiveRepoBranchingModelSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      branch_types: t.Optional(
        t.Array(
          t.Object(
            {
              kind: t.UnionEnum(['feature', 'bugfix', 'release', 'hotfix'], {
                description: 'The kind of branch.',
                default: undefined,
              }),
              prefix: t.String({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
              }),
            },
            { additionalProperties: false },
          ),
          { minItems: 0, maxItems: 4, uniqueItems: true, description: 'The active branch types.' },
        ),
      ),
      development: t.Optional(
        t.Object(
          {
            branch: t.Optional(BranchSchema),
            name: t.String({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
      production: t.Optional(
        t.Object(
          {
            branch: t.Optional(BranchSchema),
            name: t.String({
              description:
                'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    },
    {
      title: 'Effective Repository Branching Model',
      description: "A repository's effective branching model",
    },
  ),
])

export const ErrorSchema = t.Object(
  {
    error: t.Optional(
      t.Object(
        {
          data: t.Optional(
            t.Object({}, { description: 'Optional structured data that is endpoint-specific.' }),
          ),
          detail: t.Optional(t.String()),
          message: t.String(),
        },
        { additionalProperties: false },
      ),
    ),
    type: t.String(),
  },
  {
    title: 'Error',
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export const ExportOptionsSchema = t.Object(
  {
    include_attachments: t.Optional(t.Boolean()),
    project_key: t.Optional(t.String()),
    project_name: t.Optional(t.String()),
    send_email: t.Optional(t.Boolean()),
    type: t.String(),
  },
  { title: 'Export Options', description: 'Options for issue export.' },
)

export const HookEventSchema = t.Object(
  {
    category: t.Optional(t.String({ description: 'The category this event belongs to.' })),
    description: t.Optional(
      t.String({ description: 'More detailed description of the webhook event type.' }),
    ),
    event: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The event identifier.', default: undefined },
      ),
    ),
    label: t.Optional(t.String({ description: 'Summary of the webhook event type.' })),
  },
  {
    additionalProperties: false,
    title: 'Hook Event',
    description: 'An event, associated with a resource or subject type.',
  },
)

export const MilestoneSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      name: t.Optional(t.String()),
    },
    { title: 'Milestone', description: "A milestone as defined in a repository's issue tracker." },
  ),
])

export const VersionSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      name: t.Optional(t.String()),
    },
    { title: 'Version', description: "A version as defined in a repository's issue tracker." },
  ),
])

export const IssueSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      assignee: t.Optional(AccountSchema),
      component: t.Optional(ComponentSchema),
      content: t.Optional(
        t.Object(
          {
            html: t.Optional(t.String({ description: "The user's content rendered as HTML." })),
            markup: t.Optional(
              t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                description: 'The type of markup language the raw content is to be interpreted in.',
                default: undefined,
              }),
            ),
            raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
          },
          { additionalProperties: false },
        ),
      ),
      created_on: t.Optional(t.Date()),
      edited_on: t.Optional(t.Date()),
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      kind: t.Optional(
        t.UnionEnum(['bug', 'enhancement', 'proposal', 'task'], { default: undefined }),
      ),
      links: t.Optional(
        t.Object(
          {
            attachments: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            comments: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            vote: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            watch: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      milestone: t.Optional(MilestoneSchema),
      priority: t.Optional(
        t.UnionEnum(['trivial', 'minor', 'major', 'critical', 'blocker'], { default: undefined }),
      ),
      reporter: t.Optional(AccountSchema),
      repository: t.Optional(RepositorySchema),
      state: t.Optional(
        t.UnionEnum(
          ['new', 'open', 'resolved', 'on hold', 'invalid', 'duplicate', 'wontfix', 'closed'],
          { default: undefined },
        ),
      ),
      title: t.Optional(t.String()),
      updated_on: t.Optional(t.Date()),
      version: t.Optional(VersionSchema),
      votes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    },
    { title: 'Issue', description: 'An issue.' },
  ),
])

export const IssueAttachmentSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      name: t.Optional(t.String()),
    },
    {
      title: 'Issue Attachment',
      description:
        "An issue file attachment's meta data. Note this does not contain the file's actual contents.",
    },
  ),
])

export const IssueChangeSchema = t.Object(
  {
    changes: t.Optional(
      t.Object(
        {
          assignee: t.Optional(
            t.Object(
              { new: t.Optional(t.String()), old: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
          component: t.Optional(
            t.Object(
              { new: t.Optional(t.String()), old: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
          content: t.Optional(
            t.Object(
              { new: t.Optional(t.String()), old: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
          kind: t.Optional(
            t.Object(
              { new: t.Optional(t.String()), old: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
          milestone: t.Optional(
            t.Object(
              { new: t.Optional(t.String()), old: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
          priority: t.Optional(
            t.Object(
              { new: t.Optional(t.String()), old: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
          state: t.Optional(
            t.Object(
              { new: t.Optional(t.String()), old: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
          title: t.Optional(
            t.Object(
              { new: t.Optional(t.String()), old: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
          version: t.Optional(
            t.Object(
              { new: t.Optional(t.String()), old: t.Optional(t.String()) },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    created_on: t.Optional(t.Date()),
    issue: t.Optional(IssueSchema),
    links: t.Optional(
      t.Object(
        {
          issue: t.Optional(
            t.Object(
              { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
              {
                additionalProperties: false,
                title: 'Link',
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
          self: t.Optional(
            t.Object(
              { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
              {
                additionalProperties: false,
                title: 'Link',
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    message: t.Optional(
      t.Object(
        {
          html: t.Optional(t.String({ description: "The user's content rendered as HTML." })),
          markup: t.Optional(
            t.UnionEnum(['markdown', 'creole', 'plaintext'], {
              description: 'The type of markup language the raw content is to be interpreted in.',
              default: undefined,
            }),
          ),
          raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
        },
        { additionalProperties: false },
      ),
    ),
    name: t.Optional(t.String()),
    type: t.String(),
    user: t.Optional(AccountSchema),
  },
  { title: 'Issue Change', description: 'An issue change.' },
)

export const IssueCommentSchema = t.Intersect([
  CommentSchema,
  t.Object(
    { issue: t.Optional(IssueSchema) },
    { title: 'Issue Comment', description: 'A issue comment.' },
  ),
])

export const IssueJobStatusSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of issues already imported/exported',
      }),
    ),
    pct: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 100,
        description: 'The percentage of issues already imported/exported',
      }),
    ),
    phase: t.Optional(t.String({ description: 'The phase of the import/export job' })),
    status: t.Optional(
      t.UnionEnum(['ACCEPTED', 'STARTED', 'RUNNING', 'FAILURE'], {
        description: 'The status of the import/export job',
        default: undefined,
      }),
    ),
    total: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The total number of issues being imported/exported',
      }),
    ),
    type: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    title: 'Issue Job Status',
    description: 'The status of an import or export job',
  },
)

export const JiraProjectSchema = t.Intersect([
  ObjectSchema,
  t.Object({}, { description: 'A Jira Project.' }),
])

export const JiraSiteSchema = t.Intersect([
  ObjectSchema,
  t.Object({}, { description: 'A Jira Site.' }),
])

export const PageSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
  },
  { additionalProperties: false, title: 'Page' },
)

export const PaginatedAccountsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(AccountSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Accounts',
    description: 'A paginated list of accounts.',
  },
)

export const ReportAnnotationSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      annotation_type: t.Optional(
        t.UnionEnum(['VULNERABILITY', 'CODE_SMELL', 'BUG'], {
          description: 'The type of the report.',
          default: undefined,
        }),
      ),
      created_on: t.Optional(t.Date({ description: 'The timestamp when the report was created.' })),
      details: t.Optional(
        t.String({ description: 'The details to show to users when clicking on the annotation.' }),
      ),
      external_id: t.Optional(
        t.String({
          description:
            "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
        }),
      ),
      line: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
        }),
      ),
      link: t.Optional(
        t.String({
          format: 'uri',
          description: 'A URL linking to the annotation in an external tool.',
        }),
      ),
      path: t.Optional(
        t.String({
          description:
            'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
        }),
      ),
      result: t.Optional(
        t.UnionEnum(['PASSED', 'FAILED', 'SKIPPED', 'IGNORED'], {
          description: 'The state of the report. May be set to PENDING and later updated.',
          default: undefined,
        }),
      ),
      severity: t.Optional(
        t.UnionEnum(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'], {
          description: 'The severity of the annotation.',
          default: undefined,
        }),
      ),
      summary: t.Optional(t.String({ description: 'The message to display to users.' })),
      updated_on: t.Optional(t.Date({ description: 'The timestamp when the report was updated.' })),
      uuid: t.Optional(
        t.String({ description: 'The UUID that can be used to identify the annotation.' }),
      ),
    },
    { title: 'Report Annotation', description: 'A report for a commit.' },
  ),
])

export const PaginatedAnnotationsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(ReportAnnotationSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { title: 'Paginated Annotations', description: 'A paginated list of annotations.' },
)

export const PaginatedBranchesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(BranchSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Branches',
    description: 'A paginated list of branches.',
  },
)

export const PaginatedBranchrestrictionsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(BranchrestrictionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Branch Restrictions',
    description: 'A paginated list of branch restriction rules.',
  },
)

export const PaginatedChangesetSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(BaseCommitSchema, { minItems: 0, uniqueItems: true })),
  },
  { additionalProperties: false, title: 'Page', description: 'A paginated list of commits.' },
)

export const PaginatedCommitCommentsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(CommitCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Commit Comments',
    description: 'A paginated list of commit comments.',
  },
)

export const PaginatedCommitstatusesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(CommitstatusSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Commit Statuses',
    description: 'A paginated list of commit status objects.',
  },
)

export const PaginatedComponentsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(ComponentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Components',
    description: 'A paginated list of issue tracker components.',
  },
)

export const PaginatedDefaultReviewerAndTypeSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(DefaultReviewerAndTypeSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Default Reviewer and Type',
    description: 'A paginated list of default reviewers with reviewer type.',
  },
)

export const PaginatedDeployKeysSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(DeployKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Deploy Keys',
    description: 'A paginated list of deploy keys.',
  },
)

export const PaginatedDeploymentVariableSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(DeploymentVariableSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { title: 'Paginated Deployment Variables', description: 'A paged list of deployment variables.' },
)

export const PaginatedDeploymentsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(DeploymentSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
  },
  { title: 'Paginated Deployments', description: 'A paged list of deployments' },
)

export const PaginatedDiffstatsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(DiffstatSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Diff Stat',
    description: 'A paginated list of diffstats.',
  },
)

export const PaginatedEnvironmentsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(DeploymentEnvironmentSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { title: 'Paginated Deployment Environments', description: 'A paged list of environments' },
)

export const PaginatedFilesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(CommitFileSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Files',
    description: 'A paginated list of commit_file objects.',
  },
)

export const PaginatedHookEventsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(HookEventSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Hook Events',
    description: 'A paginated list of webhook types available to subscribe on.',
  },
)

export const PaginatedIssueAttachmentsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(IssueAttachmentSchema, { minItems: 0 })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Issue Attachment',
    description: 'A paginated list of issue attachments.',
  },
)

export const PaginatedIssueCommentsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(IssueCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Issue Comments',
    description: 'A paginated list of issue comments.',
  },
)

export const PaginatedIssuesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(IssueSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Issues',
    description: 'A paginated list of issues.',
  },
)

export const PaginatedLogEntriesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(IssueChangeSchema, { minItems: 0 })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Log Entries',
    description: 'A paginated list of issue changes.',
  },
)

export const PaginatedMilestonesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(MilestoneSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Milestones',
    description: 'A paginated list of issue tracker milestones.',
  },
)

export const PipelineCacheSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      created_on: t.Optional(t.Date({ description: 'The timestamp when the cache was created.' })),
      file_size_bytes: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The size of the file containing the archive of the cache.',
        }),
      ),
      key_hash: t.Optional(t.String({ description: 'The key hash of the cache version.' })),
      name: t.Optional(t.String({ description: 'The name of the cache.' })),
      path: t.Optional(
        t.String({ description: 'The path where the cache contents were retrieved from.' }),
      ),
      pipeline_uuid: t.Optional(
        t.String({ description: 'The UUID of the pipeline that created the cache.' }),
      ),
      step_uuid: t.Optional(
        t.String({ description: 'The uuid of the step that created the cache.' }),
      ),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the pipeline cache.' })),
    },
    {
      title: 'Pipeline Cache',
      description: 'A representation of metadata for a pipeline cache for given repository.',
    },
  ),
])

export const PaginatedPipelineCachesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineCacheSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
  },
  { title: 'Paginated Pipeline Cache', description: 'A paged list of pipeline caches' },
)

export const PipelineSshPublicKeySchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      key: t.Optional(t.String({ description: 'The base64 encoded public key.' })),
      key_type: t.Optional(t.String({ description: 'The type of the public key.' })),
      md5_fingerprint: t.Optional(
        t.String({ description: 'The MD5 fingerprint of the public key.' }),
      ),
      sha256_fingerprint: t.Optional(
        t.String({ description: 'The SHA-256 fingerprint of the public key.' }),
      ),
    },
    { title: 'Pipeline SSH Public Key', description: 'A Pipelines known host public key.' },
  ),
])

export const PipelineKnownHostSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      hostname: t.Optional(t.String({ description: 'The hostname of the known host.' })),
      public_key: t.Optional(PipelineSshPublicKeySchema),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the known host.' })),
    },
    { title: 'Pipeline Known Host', description: 'A Pipelines known host.' },
  ),
])

export const PaginatedPipelineKnownHostsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineKnownHostSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { title: 'Paginated Pipeline Known Hosts', description: 'A paged list of known hosts.' },
)

export const PipelineScheduleExecutionSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    { title: 'Pipeline Schedule Execution', description: 'A Pipelines schedule execution.' },
  ),
])

export const PaginatedPipelineScheduleExecutionsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineScheduleExecutionSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  {
    title: 'Paginated Pipeline Schedule Executions',
    description: 'A paged list of the executions of a schedule.',
  },
)

export const PipelineSelectorSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      pattern: t.Optional(
        t.String({ description: 'The name of the matching pipeline definition.' }),
      ),
      type: t.Optional(
        t.UnionEnum(['branches', 'tags', 'bookmarks', 'default', 'custom'], {
          description: 'The type of selector.',
          default: undefined,
        }),
      ),
    },
    {
      title: 'Pipeline Selector',
      description:
        'A representation of the selector that was used to identify the pipeline in the YML file.',
    },
  ),
])

export const PipelineTargetSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline Target',
      description: 'A representation of the target that a pipeline executes on.',
    },
  ),
])

export const PipelineScheduleSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      created_on: t.Optional(
        t.Date({ description: 'The timestamp when the schedule was created.' }),
      ),
      cron_pattern: t.Optional(
        t.String({ description: 'The cron expression that the schedule applies.' }),
      ),
      enabled: t.Optional(t.Boolean({ description: 'Whether the schedule is enabled.' })),
      selector: t.Optional(PipelineSelectorSchema),
      target: t.Optional(PipelineTargetSchema),
      updated_on: t.Optional(
        t.Date({ description: 'The timestamp when the schedule was updated.' }),
      ),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the schedule.' })),
    },
    { title: 'Pipeline Schedule', description: 'A Pipelines schedule.' },
  ),
])

export const PaginatedPipelineSchedulesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineScheduleSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { title: 'Paginated Pipeline Schedule', description: 'A paged list of schedules' },
)

export const PipelineImageSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
    username: t.Optional(
      t.String({
        description:
          'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
  },
  {
    title: 'Pipeline Image',
    description:
      'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
  },
)

export const PipelineCommandSchema = t.Object(
  {
    command: t.Optional(t.String({ description: 'The executable command.' })),
    name: t.Optional(t.String({ description: 'The name of the command.' })),
  },
  { title: 'Pipeline Command', description: 'An executable pipeline command.' },
)

export const PipelineStepStateSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline Step State',
      description: 'The representation of the progress state of a pipeline step.',
    },
  ),
])

export const PipelineStepSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      completed_on: t.Optional(
        t.Date({
          description:
            'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
        }),
      ),
      image: t.Optional(PipelineImageSchema),
      script_commands: t.Optional(
        t.Array(PipelineCommandSchema, {
          description:
            'The list of build commands. These commands are executed in the build container.',
        }),
      ),
      setup_commands: t.Optional(
        t.Array(PipelineCommandSchema, {
          description:
            'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
        }),
      ),
      started_on: t.Optional(
        t.Date({
          description:
            "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
        }),
      ),
      state: t.Optional(PipelineStepStateSchema),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the step.' })),
    },
    {
      title: 'Pipeline Step',
      description:
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    },
  ),
])

export const PaginatedPipelineStepsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineStepSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
  },
  { title: 'Paginated Pipeline Steps', description: 'A paged list of pipeline steps.' },
)

export const PipelineVariableSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      key: t.Optional(t.String({ description: 'The unique name of the variable.' })),
      secured: t.Optional(
        t.Boolean({
          description:
            'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
        }),
      ),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the variable.' })),
      value: t.Optional(
        t.String({
          description: 'The value of the variable. If the variable is secured, this will be empty.',
        }),
      ),
    },
    { title: 'Pipeline Variable', description: 'A Pipelines variable.' },
  ),
])

export const PaginatedPipelineVariablesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineVariableSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { title: 'Paginated Pipeline Variables', description: 'A paged list of variables.' },
)

export const PipelineStateSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline State',
      description: 'The representation of the progress state of a pipeline.',
    },
  ),
])

export const PipelineTriggerSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline Trigger',
      description: 'A representation of the trigger used for a pipeline.',
    },
  ),
])

export const PipelineSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      build_number: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'The build number of the pipeline.' }),
      ),
      build_seconds_used: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of build seconds used by this pipeline.',
        }),
      ),
      completed_on: t.Optional(
        t.Date({
          description:
            'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
        }),
      ),
      created_on: t.Optional(
        t.Date({ description: 'The timestamp when the pipeline was created.' }),
      ),
      creator: t.Optional(AccountSchema),
      repository: t.Optional(RepositorySchema),
      state: t.Optional(PipelineStateSchema),
      target: t.Optional(PipelineTargetSchema),
      trigger: t.Optional(PipelineTriggerSchema),
      uuid: t.Optional(t.String({ description: 'The UUID identifying the pipeline.' })),
    },
    {
      title: 'Pipeline',
      description: 'A Bitbucket Pipeline. This represents an actual pipeline result.',
    },
  ),
])

export const PaginatedPipelinesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(PipelineSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
  },
  { title: 'Paginated Pipelines', description: 'A paged list of pipelines' },
)

export const ProjectDeployKeySchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      added_on: t.Optional(t.Date()),
      comment: t.Optional(
        t.String({ description: 'The comment parsed from the deploy key (if present)' }),
      ),
      created_by: t.Optional(AccountSchema),
      key: t.Optional(t.String({ description: 'The deploy key value.' })),
      label: t.Optional(t.String({ description: 'The user-defined label for the deploy key' })),
      last_used: t.Optional(t.Date()),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      project: t.Optional(ProjectSchema),
    },
    { title: 'Project Deploy Key', description: 'Represents deploy key for a project.' },
  ),
])

export const PaginatedProjectDeployKeysSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(ProjectDeployKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Project Deploy Keys',
    description: 'A paginated list of project deploy keys.',
  },
)

export const PaginatedProjectsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(ProjectSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Projects',
    description: 'A paginated list of projects',
  },
)

export const PullrequestEndpointSchema = t.Object(
  {
    branch: t.Optional(
      t.Object(
        {
          default_merge_strategy: t.Optional(
            t.String({
              description:
                'The default merge strategy, when this endpoint is the destination of the pull request.',
            }),
          ),
          merge_strategies: t.Optional(
            t.Array(
              t.UnionEnum(['merge_commit', 'squash', 'fast_forward'], { default: undefined }),
              {
                description:
                  'Available merge strategies, when this endpoint is the destination of the pull request.',
              },
            ),
          ),
          name: t.Optional(t.String()),
        },
        { additionalProperties: false, title: 'Pull Request Branch' },
      ),
    ),
    commit: t.Optional(
      t.Object(
        { hash: t.Optional(t.String({ pattern: '[0-9a-f]{7,}?' })) },
        { additionalProperties: false, title: 'Pull Request Commit' },
      ),
    ),
    repository: t.Optional(RepositorySchema),
  },
  { additionalProperties: false, title: 'Pull Request Endpoint' },
)

export const PullrequestSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      author: t.Optional(AccountSchema),
      close_source_branch: t.Optional(
        t.Boolean({
          description:
            'A boolean flag indicating if merging the pull request closes the source branch.',
        }),
      ),
      closed_by: t.Optional(AccountSchema),
      comment_count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'The number of comments for a specific pull request.',
        }),
      ),
      created_on: t.Optional(
        t.Date({ description: 'The ISO8601 timestamp the request was created.' }),
      ),
      destination: t.Optional(PullrequestEndpointSchema),
      id: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
        }),
      ),
      links: t.Optional(
        t.Object(
          {
            activity: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            approve: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            comments: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            commits: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            decline: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            diff: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            diffstat: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            merge: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      merge_commit: t.Optional(
        t.Object(
          { hash: t.Optional(t.String({ pattern: '[0-9a-f]{7,}?' })) },
          { additionalProperties: false, title: 'Pull Request Commit' },
        ),
      ),
      participants: t.Optional(
        t.Array(ParticipantSchema, {
          description:
            "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
        }),
      ),
      reason: t.Optional(
        t.String({
          description:
            'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
        }),
      ),
      rendered: t.Optional(
        t.Object(
          {
            description: t.Optional(
              t.Object(
                {
                  html: t.Optional(
                    t.String({ description: "The user's content rendered as HTML." }),
                  ),
                  markup: t.Optional(
                    t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                      description:
                        'The type of markup language the raw content is to be interpreted in.',
                      default: undefined,
                    }),
                  ),
                  raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
                },
                { additionalProperties: false },
              ),
            ),
            reason: t.Optional(
              t.Object(
                {
                  html: t.Optional(
                    t.String({ description: "The user's content rendered as HTML." }),
                  ),
                  markup: t.Optional(
                    t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                      description:
                        'The type of markup language the raw content is to be interpreted in.',
                      default: undefined,
                    }),
                  ),
                  raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
                },
                { additionalProperties: false },
              ),
            ),
            title: t.Optional(
              t.Object(
                {
                  html: t.Optional(
                    t.String({ description: "The user's content rendered as HTML." }),
                  ),
                  markup: t.Optional(
                    t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                      description:
                        'The type of markup language the raw content is to be interpreted in.',
                      default: undefined,
                    }),
                  ),
                  raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
                },
                { additionalProperties: false },
              ),
            ),
          },
          {
            additionalProperties: false,
            title: 'Rendered Pull Request Markup',
            description:
              'User provided pull request text, interpreted in a markup language and rendered in HTML',
          },
        ),
      ),
      reviewers: t.Optional(
        t.Array(AccountSchema, {
          description:
            "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
        }),
      ),
      source: t.Optional(PullrequestEndpointSchema),
      state: t.Optional(
        t.UnionEnum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'], {
          description: "The pull request's current status.",
          default: undefined,
        }),
      ),
      summary: t.Optional(
        t.Object(
          {
            html: t.Optional(t.String({ description: "The user's content rendered as HTML." })),
            markup: t.Optional(
              t.UnionEnum(['markdown', 'creole', 'plaintext'], {
                description: 'The type of markup language the raw content is to be interpreted in.',
                default: undefined,
              }),
            ),
            raw: t.Optional(t.String({ description: 'The text as it was typed by a user.' })),
          },
          { additionalProperties: false },
        ),
      ),
      task_count: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'The number of open tasks for a specific pull request.',
        }),
      ),
      title: t.Optional(t.String({ description: 'Title of the pull request.' })),
      updated_on: t.Optional(
        t.Date({ description: 'The ISO8601 timestamp the request was last updated.' }),
      ),
    },
    { title: 'Pull Request', description: 'A pull request object.' },
  ),
])

export const PullrequestCommentSchema = t.Intersect([
  CommentSchema,
  t.Object(
    { pullrequest: t.Optional(PullrequestSchema) },
    { title: 'Pull Request Comment', description: 'A pullrequest comment.' },
  ),
])

export const PaginatedPullrequestCommentsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(PullrequestCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Pull Request Comments',
    description: 'A paginated list of pullrequest comments.',
  },
)

export const PaginatedPullrequestsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(PullrequestSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Pull Requests',
    description: 'A paginated list of pullrequests.',
  },
)

export const PaginatedRefsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(RefSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Refs',
    description: 'A paginated list of refs.',
  },
)

export const ReportDataSchema = t.Object(
  {
    title: t.Optional(
      t.String({ description: 'A string describing what this data field represents.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['BOOLEAN', 'DATE', 'DURATION', 'LINK', 'NUMBER', 'PERCENTAGE', 'TEXT'], {
        description:
          'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
        default: undefined,
      }),
    ),
    value: t.Optional(t.Object({}, { description: 'The value of the data element.' })),
  },
  {
    title: 'Report Data',
    description: 'A key-value element that will be displayed along with the report.',
  },
)

export const ReportSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      created_on: t.Optional(t.Date({ description: 'The timestamp when the report was created.' })),
      data: t.Optional(
        t.Array(ReportDataSchema, {
          description: 'An array of data fields to display information on the report. Maximum 10.',
        }),
      ),
      details: t.Optional(
        t.String({ description: 'A string to describe the purpose of the report.' }),
      ),
      external_id: t.Optional(
        t.String({
          description:
            "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
        }),
      ),
      link: t.Optional(
        t.String({
          format: 'uri',
          description: 'A URL linking to the results of the report in an external tool.',
        }),
      ),
      logo_url: t.Optional(
        t.String({
          format: 'uri',
          description:
            'A URL to the report logo. If none is provided, the default insights logo will be used.',
        }),
      ),
      remote_link_enabled: t.Optional(
        t.Boolean({
          description:
            'If enabled, a remote link is created in Jira for the issue associated with the commit the report belongs to.',
        }),
      ),
      report_type: t.Optional(
        t.UnionEnum(['SECURITY', 'COVERAGE', 'TEST', 'BUG'], {
          description: 'The type of the report.',
          default: undefined,
        }),
      ),
      reporter: t.Optional(
        t.String({
          description: 'A string to describe the tool or company who created the report.',
        }),
      ),
      result: t.Optional(
        t.UnionEnum(['PASSED', 'FAILED', 'PENDING'], {
          description: 'The state of the report. May be set to PENDING and later updated.',
          default: undefined,
        }),
      ),
      title: t.Optional(t.String({ description: 'The title of the report.' })),
      updated_on: t.Optional(t.Date({ description: 'The timestamp when the report was updated.' })),
      uuid: t.Optional(
        t.String({ description: 'The UUID that can be used to identify the report.' }),
      ),
    },
    { title: 'Commit Report', description: 'A report for a commit.' },
  ),
])

export const PaginatedReportsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(ReportSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
  },
  { title: 'Paginated Reports', description: 'A paginated list of reports.' },
)

export const PaginatedRepositoriesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(RepositorySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Repositories',
    description: 'A paginated list of repositories.',
  },
)

export const RepositoryGroupPermissionSchema = t.Object(
  {
    group: t.Optional(GroupSchema),
    links: t.Optional(
      t.Object(
        {
          self: t.Optional(
            t.Object(
              { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
              {
                additionalProperties: false,
                title: 'Link',
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    permission: t.Optional(t.UnionEnum(['read', 'write', 'admin', 'none'], { default: undefined })),
    repository: t.Optional(RepositorySchema),
    type: t.String(),
  },
  {
    title: 'Repository Group Permission',
    description: "A group's permission for a given repository.",
  },
)

export const PaginatedRepositoryGroupPermissionsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(
      t.Array(RepositoryGroupPermissionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Paginated Repository Group Permissions',
    description: 'A paginated list of repository group permissions.',
  },
)

export const RepositoryPermissionSchema = t.Object(
  {
    permission: t.Optional(t.UnionEnum(['read', 'write', 'admin', 'none'], { default: undefined })),
    repository: t.Optional(RepositorySchema),
    type: t.String(),
    user: t.Optional(UserSchema),
  },
  { title: 'Repository Permission', description: "A user's permission for a given repository." },
)

export const PaginatedRepositoryPermissionsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(RepositoryPermissionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Repository Permissions',
    description: 'A paginated list of repository permissions.',
  },
)

export const RepositoryUserPermissionSchema = t.Object(
  {
    links: t.Optional(
      t.Object(
        {
          self: t.Optional(
            t.Object(
              { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
              {
                additionalProperties: false,
                title: 'Link',
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    permission: t.Optional(t.UnionEnum(['read', 'write', 'admin', 'none'], { default: undefined })),
    repository: t.Optional(RepositorySchema),
    type: t.String(),
    user: t.Optional(UserSchema),
  },
  {
    title: 'Repository User Permission',
    description: "A user's direct permission for a given repository.",
  },
)

export const PaginatedRepositoryUserPermissionsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(RepositoryUserPermissionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Repository User Permissions',
    description: 'A paginated list of repository user permissions.',
  },
)

export const SnippetSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      created_on: t.Optional(t.Date()),
      creator: t.Optional(AccountSchema),
      id: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
      is_private: t.Optional(t.Boolean()),
      owner: t.Optional(AccountSchema),
      scm: t.Optional(t.Literal('git', { description: 'The DVCS used to store the snippet.' })),
      title: t.Optional(t.String()),
      updated_on: t.Optional(t.Date()),
    },
    { title: 'Snippet', description: 'A snippet object.' },
  ),
])

export const SnippetCommentSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      snippet: t.Optional(SnippetSchema),
    },
    { title: 'Snippet Comment', description: 'A comment on a snippet.' },
  ),
])

export const PaginatedSnippetCommentsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(SnippetCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Snippet Comments',
    description: 'A paginated list of snippet comments.',
  },
)

export const SnippetCommitSchema = t.Intersect([
  BaseCommitSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            diff: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            html: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      snippet: t.Optional(SnippetSchema),
    },
    { title: 'Snippet Commit', description: '' },
  ),
])

export const PaginatedSnippetCommitSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(SnippetCommitSchema, { minItems: 0 })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Snippet Commits',
    description: 'A paginated list of snippet commits.',
  },
)

export const PaginatedSnippetsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(SnippetSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Snippets',
    description: 'A paginated list of snippets.',
  },
)

export const SshKeySchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      comment: t.Optional(
        t.String({ description: 'The comment parsed from the SSH key (if present)' }),
      ),
      created_on: t.Optional(t.Date()),
      key: t.Optional(t.String({ description: 'The SSH public key value in OpenSSH format.' })),
      label: t.Optional(t.String({ description: 'The user-defined label for the SSH key' })),
      last_used: t.Optional(t.Date()),
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      uuid: t.Optional(t.String({ description: "The SSH key's immutable ID." })),
    },
    { title: 'SSH Key', description: 'Base type for representing SSH public keys.' },
  ),
])

export const SshAccountKeySchema = t.Intersect([
  SshKeySchema,
  t.Object(
    { owner: t.Optional(AccountSchema) },
    { title: 'SSH Account Key', description: 'Represents an SSH public key for a user.' },
  ),
])

export const PaginatedSshUserKeysSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(SshAccountKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated SSH User Keys',
    description: 'A paginated list of SSH keys.',
  },
)

export const TagSchema = t.Intersect([
  RefSchema,
  t.Object(
    {
      date: t.Optional(t.Date({ description: 'The date that the tag was created, if available' })),
      message: t.Optional(
        t.String({ description: 'The message associated with the tag, if available.' }),
      ),
      tagger: t.Optional(AuthorSchema),
    },
    { title: 'Tag', description: 'A tag object, representing a tag in a repository.' },
  ),
])

export const PaginatedTagsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(TagSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Tags',
    description: 'A paginated list of tags.',
  },
)

export const TreeentrySchema = t.Object(
  {
    commit: t.Optional(CommitSchema),
    path: t.Optional(t.String({ description: 'The path in the repository' })),
    type: t.String(),
  },
  {
    title: 'Tree Entry',
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export const PaginatedTreeentriesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(TreeentrySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Tree Entry',
    description: 'A paginated list of commit_file and/or commit_directory objects.',
  },
)

export const PaginatedVersionsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(VersionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Versions',
    description: 'A paginated list of issue tracker versions.',
  },
)

export const WebhookSubscriptionSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      active: t.Optional(t.Boolean()),
      created_at: t.Optional(t.Date()),
      description: t.Optional(
        t.String({ description: 'A user-defined description of the webhook.' }),
      ),
      events: t.Optional(
        t.Array(
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
          {
            minItems: 1,
            uniqueItems: true,
            description: 'The events this webhook is subscribed to.',
          },
        ),
      ),
      subject: t.Optional(ObjectSchema),
      subject_type: t.Optional(
        t.UnionEnum(['repository', 'workspace'], {
          description:
            'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
          default: undefined,
        }),
      ),
      url: t.Optional(t.String({ format: 'uri', description: 'The URL events get delivered to.' })),
      uuid: t.Optional(t.String({ description: "The webhook's id" })),
    },
    { title: 'Webhook Subscription', description: 'A Webhook subscription.' },
  ),
])

export const PaginatedWebhookSubscriptionsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(WebhookSubscriptionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Webhook Subscriptions',
    description: 'A paginated list of webhook subscriptions',
  },
)

export const WorkspaceMembershipSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Object(
          {
            self: t.Optional(
              t.Object(
                { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
                {
                  additionalProperties: false,
                  title: 'Link',
                  description: 'A link to a resource related to this object.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
      ),
      user: t.Optional(AccountSchema),
      workspace: t.Optional(WorkspaceSchema),
    },
    {
      title: 'Workspace Membership',
      description: 'A Bitbucket workspace membership.\n            Links a user to a workspace.',
    },
  ),
])

export const PaginatedWorkspaceMembershipsSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(WorkspaceMembershipSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Workspace Memberships',
    description: 'A paginated list of workspace memberships.',
  },
)

export const PaginatedWorkspacesSchema = t.Object(
  {
    next: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: t.Optional(t.Array(WorkspaceSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    additionalProperties: false,
    title: 'Paginated Workspaces',
    description: 'A paginated list of workspaces.',
  },
)

export const PipelineBuildNumberSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      next: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The next number that will be used as build number.',
        }),
      ),
    },
    { title: 'Pipeline Build Number', description: 'A Pipelines build number.' },
  ),
])

export const PipelineCacheContentUriSchema = t.Object(
  {
    uri: t.Optional(
      t.String({ format: 'uri', description: 'The uri for pipeline cache content.' }),
    ),
  },
  {
    title: 'Pipeline Cache Content URI',
    description: 'A representation of the location of pipeline cache content.',
  },
)

export const PipelineCommitTargetSchema = t.Intersect([
  PipelineTargetSchema,
  t.Object(
    { commit: t.Optional(CommitSchema), selector: t.Optional(PipelineSelectorSchema) },
    { title: 'Pipeline Commit Target', description: 'A Bitbucket Pipelines commit target.' },
  ),
])

export const PipelineErrorSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      key: t.Optional(t.String({ description: 'The error key.' })),
      message: t.Optional(t.String({ description: 'The error message.' })),
    },
    { title: 'Pipeline Error', description: 'An error causing a pipeline failure.' },
  ),
])

export const PipelineRefTargetSchema = t.Intersect([
  PipelineTargetSchema,
  t.Object(
    {
      commit: t.Optional(CommitSchema),
      ref_name: t.Optional(t.String({ description: 'The name of the reference.' })),
      ref_type: t.Optional(
        t.UnionEnum(['branch', 'tag', 'named_branch', 'bookmark'], {
          description: 'The type of reference (branch/tag).',
          default: undefined,
        }),
      ),
      selector: t.Optional(PipelineSelectorSchema),
    },
    { title: 'Pipeline Ref Target', description: 'A Bitbucket Pipelines reference target.' },
  ),
])

export const PipelineScheduleExecutionErroredSchema = t.Intersect([
  PipelineScheduleExecutionSchema,
  t.Object(
    { error: t.Optional(PipelineErrorSchema) },
    { description: 'A Pipelines schedule execution that failed to be executed.' },
  ),
])

export const PipelineScheduleExecutionExecutedSchema = t.Intersect([
  PipelineScheduleExecutionSchema,
  t.Object(
    { pipeline: t.Optional(PipelineSchema) },
    { description: 'A Pipelines executed schedule execution.' },
  ),
])

export const PipelineSshKeyPairSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      private_key: t.Optional(
        t.String({
          description:
            'The SSH private key. This value will be empty when retrieving the SSH key pair.',
        }),
      ),
      public_key: t.Optional(t.String({ description: 'The SSH public key.' })),
    },
    { title: 'Pipeline SSH Key Pair', description: 'A Pipelines SSH key pair.' },
  ),
])

export const PipelineStateCompletedResultSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    { title: 'Pipeline Completed Result', description: 'A result of a completed pipeline state.' },
  ),
])

export const PipelineStateCompletedSchema = t.Intersect([
  PipelineStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('COMPLETED', { description: 'The name of pipeline state (COMPLETED).' }),
      ),
      result: t.Optional(PipelineStateCompletedResultSchema),
    },
    {
      title: 'Pipeline Completed State',
      description: 'A Bitbucket Pipelines COMPLETED pipeline state.',
    },
  ),
])

export const PipelineStateCompletedErrorSchema = t.Intersect([
  PipelineStateCompletedResultSchema,
  t.Object(
    {
      error: t.Optional(PipelineErrorSchema),
      name: t.Optional(t.Literal('ERROR', { description: 'The name of the result (ERROR)' })),
    },
    {
      title: 'Pipeline Completed Error',
      description: 'A Bitbucket Pipelines ERROR pipeline result.',
    },
  ),
])

export const PipelineStateCompletedExpiredSchema = t.Intersect([
  PipelineStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('EXPIRED', { description: 'The name of the stopped result (EXPIRED).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines EXPIRED pipeline result.' },
  ),
])

export const PipelineStateCompletedFailedSchema = t.Intersect([
  PipelineStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('FAILED', { description: 'The name of the failed result (FAILED).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines FAILED pipeline result.' },
  ),
])

export const PipelineStateCompletedStoppedSchema = t.Intersect([
  PipelineStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('STOPPED', { description: 'The name of the stopped result (STOPPED).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines STOPPED pipeline result.' },
  ),
])

export const PipelineStateCompletedSuccessfulSchema = t.Intersect([
  PipelineStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('SUCCESSFUL', { description: 'The name of the successful result (SUCCESSFUL).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines SUCCESSFUL pipeline result.' },
  ),
])

export const PipelineStateInProgressStageSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline In-Progress Stage',
      description: 'A result of an in progress pipeline state.',
    },
  ),
])

export const PipelineStateInProgressSchema = t.Intersect([
  PipelineStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('IN_PROGRESS', { description: 'The name of pipeline state (IN_PROGRESS).' }),
      ),
      stage: t.Optional(PipelineStateInProgressStageSchema),
    },
    {
      title: 'Pipeline In-Progress State',
      description: 'A Bitbucket Pipelines IN_PROGRESS pipeline state.',
    },
  ),
])

export const PipelineStateInProgressPausedSchema = t.Intersect([
  PipelineStateInProgressStageSchema,
  t.Object(
    { name: t.Optional(t.Literal('PAUSED', { description: 'The name of the stage (PAUSED)' })) },
    { description: 'A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.' },
  ),
])

export const PipelineStateInProgressRunningSchema = t.Intersect([
  PipelineStateInProgressStageSchema,
  t.Object(
    { name: t.Optional(t.Literal('RUNNING', { description: 'The name of the stage (RUNNING)' })) },
    { description: 'A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.' },
  ),
])

export const PipelineStatePendingSchema = t.Intersect([
  PipelineStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('PENDING', { description: 'The name of pipeline state (PENDING).' }),
      ),
    },
    {
      title: 'Pipeline Pending State',
      description: 'A Bitbucket Pipelines PENDING pipeline state.',
    },
  ),
])

export const PipelineStepErrorSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      key: t.Optional(t.String({ description: 'The error key.' })),
      message: t.Optional(t.String({ description: 'The error message.' })),
    },
    { title: 'Pipeline Step Error', description: 'An error causing a step failure.' },
  ),
])

export const PipelineStepStateCompletedResultSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      title: 'Pipeline Completed Step Result',
      description: 'A result of a completed pipeline step state.',
    },
  ),
])

export const PipelineStepStateCompletedSchema = t.Intersect([
  PipelineStepStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('COMPLETED', { description: 'The name of pipeline step state (COMPLETED).' }),
      ),
      result: t.Optional(PipelineStepStateCompletedResultSchema),
    },
    { description: 'A Bitbucket Pipelines COMPLETED pipeline step state.' },
  ),
])

export const PipelineStepStateCompletedErrorSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    {
      error: t.Optional(PipelineStepErrorSchema),
      name: t.Optional(t.Literal('ERROR', { description: 'The name of the result (ERROR)' })),
    },
    { description: 'A Bitbucket Pipelines ERROR pipeline step result.' },
  ),
])

export const PipelineStepStateCompletedExpiredSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    { name: t.Optional(t.Literal('EXPIRED', { description: 'The name of the result (EXPIRED)' })) },
    { description: 'A Bitbucket Pipelines EXPIRED pipeline step result.' },
  ),
])

export const PipelineStepStateCompletedFailedSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    { name: t.Optional(t.Literal('FAILED', { description: 'The name of the result (FAILED)' })) },
    { description: 'A Bitbucket Pipelines FAILED pipeline step result.' },
  ),
])

export const PipelineStepStateCompletedNotRunSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    { name: t.Optional(t.Literal('NOT_RUN', { description: 'The name of the result (NOT_RUN)' })) },
    { description: 'A Bitbucket Pipelines NOT_RUN pipeline step result.' },
  ),
])

export const PipelineStepStateCompletedStoppedSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    { name: t.Optional(t.Literal('STOPPED', { description: 'The name of the result (STOPPED)' })) },
    { description: 'A Bitbucket Pipelines STOPPED pipeline step result.' },
  ),
])

export const PipelineStepStateCompletedSuccessfulSchema = t.Intersect([
  PipelineStepStateCompletedResultSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('SUCCESSFUL', { description: 'The name of the result (SUCCESSFUL)' }),
      ),
    },
    { description: 'A Bitbucket Pipelines SUCCESSFUL pipeline step result.' },
  ),
])

export const PipelineStepStateInProgressSchema = t.Intersect([
  PipelineStepStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('IN_PROGRESS', { description: 'The name of pipeline step state (IN_PROGRESS).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines IN_PROGRESS pipeline step state.' },
  ),
])

export const PipelineStepStatePendingSchema = t.Intersect([
  PipelineStepStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('PENDING', { description: 'The name of pipeline step state (PENDING).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines PENDING pipeline step state.' },
  ),
])

export const PipelineStepStateReadySchema = t.Intersect([
  PipelineStepStateSchema,
  t.Object(
    {
      name: t.Optional(
        t.Literal('READY', { description: 'The name of pipeline step state (READY).' }),
      ),
    },
    { description: 'A Bitbucket Pipelines READY pipeline step state.' },
  ),
])

export const PipelineTriggerManualSchema = t.Intersect([
  PipelineTriggerSchema,
  t.Object(
    {},
    { title: 'Pipeline Manual Trigger', description: 'A Bitbucket Pipelines MANUAL trigger.' },
  ),
])

export const PipelineTriggerPushSchema = t.Intersect([
  PipelineTriggerSchema,
  t.Object(
    {},
    { title: 'Pipeline Push Trigger', description: 'A Bitbucket Pipelines PUSH trigger.' },
  ),
])

export const PipelinesConfigSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      enabled: t.Optional(
        t.Boolean({ description: 'Whether Pipelines is enabled for the repository.' }),
      ),
      repository: t.Optional(RepositorySchema),
    },
    {
      title: 'Pipelines Configuration',
      description: 'The Pipelines configuration for a repository.',
    },
  ),
])

export const PipelinesDdevPipelineStepSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      description:
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    },
  ),
])

export const PipelinesStgWestPipelineStepSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {},
    {
      description:
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    },
  ),
])

export const ProjectBranchingModelSchema = t.Intersect([
  ObjectSchema,
  t.Object(
    {
      branch_types: t.Optional(
        t.Array(
          t.Object(
            {
              kind: t.UnionEnum(['feature', 'bugfix', 'release', 'hotfix'], {
                description: 'The kind of branch.',
                default: undefined,
              }),
              prefix: t.String({
                description:
                  'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
              }),
            },
            { additionalProperties: false },
          ),
          { minItems: 0, maxItems: 4, uniqueItems: true, description: 'The active branch types.' },
        ),
      ),
      development: t.Optional(
        t.Object(
          {
            name: t.String({
              description:
                'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
      production: t.Optional(
        t.Object(
          {
            name: t.String({
              description:
                'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
            }),
            use_mainbranch: t.Boolean({
              description:
                'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
            }),
          },
          { additionalProperties: false },
        ),
      ),
    },
    { title: 'Project Branching Model', description: "A project's branching model" },
  ),
])

export const PullrequestMergeParametersSchema = t.Object(
  {
    close_source_branch: t.Optional(
      t.Boolean({
        description:
          'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
      }),
    ),
    merge_strategy: t.Optional(
      t.UnionEnum(['merge_commit', 'squash', 'fast_forward'], {
        description: 'The merge strategy that will be used to merge the pull request.',
        default: 'merge_commit',
      }),
    ),
    message: t.Optional(
      t.String({ description: 'The commit message that will be used on the resulting commit.' }),
    ),
    type: t.String(),
  },
  {
    title: 'Pull Request Merge Parameters',
    description: 'The metadata that describes a pull request merge.',
  },
)

export const RepositoryInheritanceStateSchema = t.Object(
  { override_settings: t.Optional(t.Object({})), type: t.String() },
  {
    title: 'Repository Inheritance State',
    description: "A json object representing the repository's inheritance state values",
  },
)

export const SearchSegmentSchema = t.Object({
  match: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  text: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const SearchLineSchema = t.Object({
  line: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  segments: t.ReadonlyOptional(t.Array(SearchSegmentSchema, { readOnly: true })),
})

export const SearchContentMatchSchema = t.Object({
  lines: t.ReadonlyOptional(t.Array(SearchLineSchema, { readOnly: true })),
})

export const SearchCodeSearchResultSchema = t.Object({
  content_match_count: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  content_matches: t.ReadonlyOptional(t.Array(SearchContentMatchSchema, { readOnly: true })),
  file: t.Optional(CommitFileSchema),
  path_matches: t.ReadonlyOptional(t.Array(SearchSegmentSchema, { readOnly: true })),
  type: t.ReadonlyOptional(t.String({ readOnly: true })),
})

export const SearchResultPageSchema = t.Object({
  next: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  page: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  pagelen: t.ReadonlyOptional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
  ),
  previous: t.ReadonlyOptional(t.String({ format: 'uri', readOnly: true })),
  query_substituted: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  size: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, readOnly: true }),
  ),
  values: t.ReadonlyOptional(t.Array(SearchCodeSearchResultSchema, { readOnly: true })),
})

export const StgWestReportSchema = t.Intersect([
  ObjectSchema,
  t.Object({}, { description: 'A report for a commit.' }),
])

export const SubjectTypesSchema = t.Object(
  {
    repository: t.Optional(
      t.Object(
        {
          events: t.Optional(
            t.Object(
              { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
              {
                additionalProperties: false,
                title: 'Link',
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    workspace: t.Optional(
      t.Object(
        {
          events: t.Optional(
            t.Object(
              { href: t.Optional(t.String({ format: 'uri' })), name: t.Optional(t.String()) },
              {
                additionalProperties: false,
                title: 'Link',
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  },
  {
    additionalProperties: false,
    title: 'Subject Types',
    description: 'The mapping of resource/subject types pointing to their individual event types.',
  },
)
