import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ObjectSchema = Type.Object(
  { type: Type.String() },
  {
    ref: 'object',
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export type Object = Static<typeof ObjectSchema>

export const LinkSchema = Type.Object(
  { href: Type.Optional(Type.String({ format: 'uri' })), name: Type.Optional(Type.String()) },
  {
    ref: 'link',
    additionalProperties: false,
    description: 'A link to a resource related to this object.',
  },
)

export type Link = Static<typeof LinkSchema>

export const AccountLinksSchema = Type.Object(
  { avatar: Type.Optional(LinkSchema) },
  { ref: 'account_links', description: 'Links related to an Account.' },
)

export type AccountLinks = Static<typeof AccountLinksSchema>

export const AccountSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        display_name: Type.Optional(Type.String()),
        links: Type.Optional(AccountLinksSchema),
        username: Type.Optional(Type.String({ pattern: '^[a-zA-Z0-9_\\-]+$' })),
        uuid: Type.Optional(Type.String()),
      },
      { description: 'An account object.' },
    ),
  ],
  { ref: 'account' },
)

export type Account = Static<typeof AccountSchema>

export const AppUserSchema = Type.Intersect(
  [
    AccountSchema,
    Type.Object(
      {
        account_id: Type.Optional(Type.String({ description: "The user's Atlassian account ID." })),
        account_status: Type.Optional(
          Type.String({
            description:
              'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
          }),
        ),
        kind: Type.Optional(Type.String({ description: 'The kind of App User.' })),
      },
      { description: 'An app user object.' },
    ),
  ],
  { ref: 'app_user' },
)

export type AppUser = Static<typeof AppUserSchema>

export const ApplicationPropertySchema = Type.Object(
  {
    _attributes: Type.Optional(
      Type.Array(Type.Union([Type.Literal('public'), Type.Literal('read_only')])),
    ),
  },
  {
    ref: 'application_property',
    description:
      'An application property. It is a caller defined JSON object that Bitbucket will store and return. \nThe `_attributes` field at its top level can be used to control who is allowed to read and update the property. \nThe keys of the JSON object must match an allowed pattern. For details, \nsee [Application properties](/cloud/bitbucket/application-properties/).\n',
  },
)

export type ApplicationProperty = Static<typeof ApplicationPropertySchema>

export const AuthorSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        raw: Type.Optional(
          Type.String({
            description:
              'The raw author value from the repository. This may be the only value available if the author does not match a user in Bitbucket.',
          }),
        ),
        user: Type.Optional(AccountSchema),
      },
      { description: 'The author of a change in a repository' },
    ),
  ],
  { ref: 'author' },
)

export type Author = Static<typeof AuthorSchema>

export const BaseCommitSchema = Type.Cyclic(
  {
    BaseCommitSchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          author: Type.Optional(AuthorSchema),
          date: Type.Optional(Type.String({ format: 'date-time' })),
          hash: Type.Optional(Type.String({ pattern: '[0-9a-f]{7,}?' })),
          message: Type.Optional(Type.String()),
          parents: Type.Optional(Type.Array(Type.Ref('BaseCommitSchema'), { minItems: 0 })),
          summary: Type.Optional(
            Type.Object(
              {
                html: Type.Optional(
                  Type.String({ description: "The user's content rendered as HTML." }),
                ),
                markup: Type.Optional(
                  Type.Union(
                    [Type.Literal('markdown'), Type.Literal('creole'), Type.Literal('plaintext')],
                    {
                      description:
                        'The type of markup language the raw content is to be interpreted in.',
                    },
                  ),
                ),
                raw: Type.Optional(
                  Type.String({ description: 'The text as it was typed by a user.' }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
        },
        { description: 'The common base type for both repository and snippet commits.' },
      ),
    ]),
  },
  'BaseCommitSchema',
  { ref: 'base_commit' },
)

export type BaseCommit = Static<typeof BaseCommitSchema>

export const ParticipantSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        approved: Type.Optional(Type.Boolean()),
        participated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "The ISO8601 timestamp of the participant's action. For approvers, this is the time of their approval. For commenters and pull request reviewers who are not approvers, this is the time they last commented, or null if they have not commented.",
          }),
        ),
        role: Type.Optional(Type.Union([Type.Literal('PARTICIPANT'), Type.Literal('REVIEWER')])),
        state: Type.Optional(
          Type.Union([Type.Literal('approved'), Type.Literal('changes_requested'), Type.Null()]),
        ),
        user: Type.Optional(AccountSchema),
      },
      {
        description: "Object describing a user's role on resources like commits or pull requests.",
      },
    ),
  ],
  { ref: 'participant' },
)

export type Participant = Static<typeof ParticipantSchema>

export const TeamLinksSchema = Type.Intersect(
  [
    AccountLinksSchema,
    Type.Object(
      {
        html: Type.Optional(LinkSchema),
        members: Type.Optional(LinkSchema),
        projects: Type.Optional(LinkSchema),
        repositories: Type.Optional(LinkSchema),
        self: Type.Optional(LinkSchema),
      },
      { description: 'Links related to a Team.' },
    ),
  ],
  { ref: 'team_links' },
)

export type TeamLinks = Static<typeof TeamLinksSchema>

export const TeamSchema = Type.Intersect(
  [
    AccountSchema,
    Type.Object({ links: Type.Optional(TeamLinksSchema) }, { description: 'A team object.' }),
  ],
  { ref: 'team' },
)

export type Team = Static<typeof TeamSchema>

export const ProjectSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        description: Type.Optional(Type.String()),
        has_publicly_visible_repos: Type.Optional(
          Type.Boolean({
            description:
              '\nIndicates whether the project contains publicly visible repositories.\nNote that private projects cannot contain public repositories.',
          }),
        ),
        is_private: Type.Optional(
          Type.Boolean({
            description:
              '\nIndicates whether the project is publicly accessible, or whether it is\nprivate to the team and consequently only visible to team members.\nNote that private projects cannot contain public repositories.',
          }),
        ),
        key: Type.Optional(Type.String({ description: "The project's key." })),
        links: Type.Optional(
          Type.Object(
            {
              avatar: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the project.' })),
        owner: Type.Optional(TeamSchema),
        updated_on: Type.Optional(Type.String({ format: 'date-time' })),
        uuid: Type.Optional(Type.String({ description: "The project's immutable id." })),
      },
      {
        description:
          'A Bitbucket project.\n            Projects are used by teams to organize repositories.',
      },
    ),
  ],
  { ref: 'project' },
)

export type Project = Static<typeof ProjectSchema>

export const BranchSchema = Type.Cyclic(
  {
    RepositorySchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          description: Type.Optional(Type.String()),
          fork_policy: Type.Optional(
            Type.Union(
              [
                Type.Literal('allow_forks'),
                Type.Literal('no_public_forks'),
                Type.Literal('no_forks'),
              ],
              {
                description:
                  '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
              },
            ),
          ),
          full_name: Type.Optional(
            Type.String({
              description:
                'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
            }),
          ),
          has_issues: Type.Optional(Type.Boolean()),
          has_wiki: Type.Optional(Type.Boolean()),
          is_private: Type.Optional(Type.Boolean()),
          language: Type.Optional(Type.String()),
          links: Type.Optional(
            Type.Object(
              {
                avatar: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                clone: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        href: Type.Optional(Type.String({ format: 'uri' })),
                        name: Type.Optional(Type.String()),
                      },
                      {
                        additionalProperties: false,
                        description: 'A link to a resource related to this object.',
                      },
                    ),
                  ),
                ),
                commits: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                downloads: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                forks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                hooks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                pullrequests: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                watchers: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          mainbranch: Type.Optional(Type.Ref('BranchSchema')),
          name: Type.Optional(Type.String()),
          owner: Type.Optional(AccountSchema),
          parent: Type.Optional(Type.Ref('RepositorySchema')),
          project: Type.Optional(ProjectSchema),
          scm: Type.Optional(Type.Literal('git')),
          size: Type.Optional(Type.Integer()),
          updated_on: Type.Optional(Type.String({ format: 'date-time' })),
          uuid: Type.Optional(
            Type.String({
              description:
                "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
            }),
          ),
        },
        { description: 'A Bitbucket repository.' },
      ),
    ]),
    CommitSchema: Type.Intersect([
      BaseCommitSchema,
      Type.Object(
        {
          participants: Type.Optional(Type.Array(ParticipantSchema, { minItems: 0 })),
          repository: Type.Optional(Type.Ref('RepositorySchema')),
        },
        { description: 'A repository commit object.' },
      ),
    ]),
    RefSchema: Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              commits: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the ref.' })),
        target: Type.Optional(Type.Ref('CommitSchema')),
        type: Type.String(),
      },
      { description: 'A ref object, representing a branch or tag in a repository.' },
    ),
    BranchSchema: Type.Intersect([
      Type.Ref('RefSchema'),
      Type.Object(
        {
          default_merge_strategy: Type.Optional(
            Type.String({
              description: 'The default merge strategy for pull requests targeting this branch.',
            }),
          ),
          merge_strategies: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('merge_commit'),
                Type.Literal('squash'),
                Type.Literal('fast_forward'),
              ]),
              {
                description: 'Available merge strategies for pull requests targeting this branch.',
              },
            ),
          ),
        },
        { description: 'A branch object, representing a branch in a repository.' },
      ),
    ]),
  },
  'BranchSchema',
  { ref: 'branch' },
)

export type Branch = Static<typeof BranchSchema>

export const RefSchema = Type.Cyclic(
  {
    RepositorySchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          description: Type.Optional(Type.String()),
          fork_policy: Type.Optional(
            Type.Union(
              [
                Type.Literal('allow_forks'),
                Type.Literal('no_public_forks'),
                Type.Literal('no_forks'),
              ],
              {
                description:
                  '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
              },
            ),
          ),
          full_name: Type.Optional(
            Type.String({
              description:
                'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
            }),
          ),
          has_issues: Type.Optional(Type.Boolean()),
          has_wiki: Type.Optional(Type.Boolean()),
          is_private: Type.Optional(Type.Boolean()),
          language: Type.Optional(Type.String()),
          links: Type.Optional(
            Type.Object(
              {
                avatar: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                clone: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        href: Type.Optional(Type.String({ format: 'uri' })),
                        name: Type.Optional(Type.String()),
                      },
                      {
                        additionalProperties: false,
                        description: 'A link to a resource related to this object.',
                      },
                    ),
                  ),
                ),
                commits: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                downloads: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                forks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                hooks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                pullrequests: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                watchers: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          mainbranch: Type.Optional(Type.Ref('BranchSchema')),
          name: Type.Optional(Type.String()),
          owner: Type.Optional(AccountSchema),
          parent: Type.Optional(Type.Ref('RepositorySchema')),
          project: Type.Optional(ProjectSchema),
          scm: Type.Optional(Type.Literal('git')),
          size: Type.Optional(Type.Integer()),
          updated_on: Type.Optional(Type.String({ format: 'date-time' })),
          uuid: Type.Optional(
            Type.String({
              description:
                "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
            }),
          ),
        },
        { description: 'A Bitbucket repository.' },
      ),
    ]),
    CommitSchema: Type.Intersect([
      BaseCommitSchema,
      Type.Object(
        {
          participants: Type.Optional(Type.Array(ParticipantSchema, { minItems: 0 })),
          repository: Type.Optional(Type.Ref('RepositorySchema')),
        },
        { description: 'A repository commit object.' },
      ),
    ]),
    BranchSchema: Type.Intersect([
      Type.Ref('RefSchema'),
      Type.Object(
        {
          default_merge_strategy: Type.Optional(
            Type.String({
              description: 'The default merge strategy for pull requests targeting this branch.',
            }),
          ),
          merge_strategies: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('merge_commit'),
                Type.Literal('squash'),
                Type.Literal('fast_forward'),
              ]),
              {
                description: 'Available merge strategies for pull requests targeting this branch.',
              },
            ),
          ),
        },
        { description: 'A branch object, representing a branch in a repository.' },
      ),
    ]),
    RefSchema: Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              commits: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the ref.' })),
        target: Type.Optional(Type.Ref('CommitSchema')),
        type: Type.String(),
      },
      { description: 'A ref object, representing a branch or tag in a repository.' },
    ),
  },
  'RefSchema',
  { ref: 'ref' },
)

export type Ref = Static<typeof RefSchema>

export const CommitSchema = Type.Cyclic(
  {
    RepositorySchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          description: Type.Optional(Type.String()),
          fork_policy: Type.Optional(
            Type.Union(
              [
                Type.Literal('allow_forks'),
                Type.Literal('no_public_forks'),
                Type.Literal('no_forks'),
              ],
              {
                description:
                  '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
              },
            ),
          ),
          full_name: Type.Optional(
            Type.String({
              description:
                'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
            }),
          ),
          has_issues: Type.Optional(Type.Boolean()),
          has_wiki: Type.Optional(Type.Boolean()),
          is_private: Type.Optional(Type.Boolean()),
          language: Type.Optional(Type.String()),
          links: Type.Optional(
            Type.Object(
              {
                avatar: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                clone: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        href: Type.Optional(Type.String({ format: 'uri' })),
                        name: Type.Optional(Type.String()),
                      },
                      {
                        additionalProperties: false,
                        description: 'A link to a resource related to this object.',
                      },
                    ),
                  ),
                ),
                commits: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                downloads: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                forks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                hooks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                pullrequests: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                watchers: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          mainbranch: Type.Optional(Type.Ref('BranchSchema')),
          name: Type.Optional(Type.String()),
          owner: Type.Optional(AccountSchema),
          parent: Type.Optional(Type.Ref('RepositorySchema')),
          project: Type.Optional(ProjectSchema),
          scm: Type.Optional(Type.Literal('git')),
          size: Type.Optional(Type.Integer()),
          updated_on: Type.Optional(Type.String({ format: 'date-time' })),
          uuid: Type.Optional(
            Type.String({
              description:
                "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
            }),
          ),
        },
        { description: 'A Bitbucket repository.' },
      ),
    ]),
    RefSchema: Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              commits: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the ref.' })),
        target: Type.Optional(Type.Ref('CommitSchema')),
        type: Type.String(),
      },
      { description: 'A ref object, representing a branch or tag in a repository.' },
    ),
    BranchSchema: Type.Intersect([
      Type.Ref('RefSchema'),
      Type.Object(
        {
          default_merge_strategy: Type.Optional(
            Type.String({
              description: 'The default merge strategy for pull requests targeting this branch.',
            }),
          ),
          merge_strategies: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('merge_commit'),
                Type.Literal('squash'),
                Type.Literal('fast_forward'),
              ]),
              {
                description: 'Available merge strategies for pull requests targeting this branch.',
              },
            ),
          ),
        },
        { description: 'A branch object, representing a branch in a repository.' },
      ),
    ]),
    CommitSchema: Type.Intersect([
      BaseCommitSchema,
      Type.Object(
        {
          participants: Type.Optional(Type.Array(ParticipantSchema, { minItems: 0 })),
          repository: Type.Optional(Type.Ref('RepositorySchema')),
        },
        { description: 'A repository commit object.' },
      ),
    ]),
  },
  'CommitSchema',
  { ref: 'commit' },
)

export type Commit = Static<typeof CommitSchema>

export const RepositorySchema = Type.Cyclic(
  {
    CommitSchema: Type.Intersect([
      BaseCommitSchema,
      Type.Object(
        {
          participants: Type.Optional(Type.Array(ParticipantSchema, { minItems: 0 })),
          repository: Type.Optional(Type.Ref('RepositorySchema')),
        },
        { description: 'A repository commit object.' },
      ),
    ]),
    RefSchema: Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              commits: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the ref.' })),
        target: Type.Optional(Type.Ref('CommitSchema')),
        type: Type.String(),
      },
      { description: 'A ref object, representing a branch or tag in a repository.' },
    ),
    BranchSchema: Type.Intersect([
      Type.Ref('RefSchema'),
      Type.Object(
        {
          default_merge_strategy: Type.Optional(
            Type.String({
              description: 'The default merge strategy for pull requests targeting this branch.',
            }),
          ),
          merge_strategies: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('merge_commit'),
                Type.Literal('squash'),
                Type.Literal('fast_forward'),
              ]),
              {
                description: 'Available merge strategies for pull requests targeting this branch.',
              },
            ),
          ),
        },
        { description: 'A branch object, representing a branch in a repository.' },
      ),
    ]),
    RepositorySchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          description: Type.Optional(Type.String()),
          fork_policy: Type.Optional(
            Type.Union(
              [
                Type.Literal('allow_forks'),
                Type.Literal('no_public_forks'),
                Type.Literal('no_forks'),
              ],
              {
                description:
                  '\nControls the rules for forking this repository.\n\n* **allow_forks**: unrestricted forking\n* **no_public_forks**: restrict forking to private forks (forks cannot\n  be made public later)\n* **no_forks**: deny all forking\n',
              },
            ),
          ),
          full_name: Type.Optional(
            Type.String({
              description:
                'The concatenation of the repository owner\'s username and the slugified name, e.g. "evzijst/interruptingcow". This is the same string used in Bitbucket URLs.',
            }),
          ),
          has_issues: Type.Optional(Type.Boolean()),
          has_wiki: Type.Optional(Type.Boolean()),
          is_private: Type.Optional(Type.Boolean()),
          language: Type.Optional(Type.String()),
          links: Type.Optional(
            Type.Object(
              {
                avatar: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                clone: Type.Optional(
                  Type.Array(
                    Type.Object(
                      {
                        href: Type.Optional(Type.String({ format: 'uri' })),
                        name: Type.Optional(Type.String()),
                      },
                      {
                        additionalProperties: false,
                        description: 'A link to a resource related to this object.',
                      },
                    ),
                  ),
                ),
                commits: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                downloads: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                forks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                hooks: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                pullrequests: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                watchers: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          mainbranch: Type.Optional(Type.Ref('BranchSchema')),
          name: Type.Optional(Type.String()),
          owner: Type.Optional(AccountSchema),
          parent: Type.Optional(Type.Ref('RepositorySchema')),
          project: Type.Optional(ProjectSchema),
          scm: Type.Optional(Type.Literal('git')),
          size: Type.Optional(Type.Integer()),
          updated_on: Type.Optional(Type.String({ format: 'date-time' })),
          uuid: Type.Optional(
            Type.String({
              description:
                "The repository's immutable id. This can be used as a substitute for the slug segment in URLs. Doing this guarantees your URLs will survive renaming of the repository by its owner, or even transfer of the repository to a different user.",
            }),
          ),
        },
        { description: 'A Bitbucket repository.' },
      ),
    ]),
  },
  'RepositorySchema',
  { ref: 'repository' },
)

export type Repository = Static<typeof RepositorySchema>

export const BranchingModelSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        branch_types: Type.Optional(
          Type.Array(
            Type.Object(
              {
                kind: Type.Union(
                  [
                    Type.Literal('feature'),
                    Type.Literal('bugfix'),
                    Type.Literal('release'),
                    Type.Literal('hotfix'),
                  ],
                  { description: 'The kind of branch.' },
                ),
                prefix: Type.String({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                }),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 0,
              maxItems: 4,
              uniqueItems: true,
              description: 'The active branch types.',
            },
          ),
        ),
        development: Type.Optional(
          Type.Object(
            {
              branch: Type.Optional(BranchSchema),
              name: Type.String({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
        production: Type.Optional(
          Type.Object(
            {
              branch: Type.Optional(BranchSchema),
              name: Type.String({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { description: "A repository's branching model" },
    ),
  ],
  { ref: 'branching_model' },
)

export type BranchingModel = Static<typeof BranchingModelSchema>

export const BranchingModelSettingsSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        branch_types: Type.Optional(
          Type.Array(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether the branch type is enabled or not. A disabled branch type may contain an invalid `prefix`.',
                  }),
                ),
                kind: Type.Union(
                  [
                    Type.Literal('feature'),
                    Type.Literal('bugfix'),
                    Type.Literal('release'),
                    Type.Literal('hotfix'),
                  ],
                  { description: 'The kind of the branch type.' },
                ),
                prefix: Type.Optional(
                  Type.String({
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
        development: Type.Optional(
          Type.Object(
            {
              is_valid: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description:
                    'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
                }),
              ),
              use_mainbranch: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        production: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({ description: 'Indicates if branch is enabled or not.' }),
              ),
              is_valid: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates if the configured branch is valid, that is, if the configured branch actually exists currently. Is always `true` when `use_mainbranch` is `true` (even if the main branch does not exist). This field is read-only. This field is ignored when updating/creating settings.',
                }),
              ),
              name: Type.Optional(
                Type.String({
                  description:
                    'The configured branch. It must be `null` when `use_mainbranch` is `true`. Otherwise it must be a non-empty value. It is possible for the configured branch to not exist (e.g. it was deleted after the settings are set). In this case `is_valid` will be `false`. The branch must exist when updating/setting the `name` or an error will occur.',
                }),
              ),
              use_mainbranch: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`). When `true` the `name` must be `null` or not provided. When `false` the `name` must contain a non-empty branch name.',
                }),
              ),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { description: "A repository's branching model settings" },
    ),
  ],
  { ref: 'branching_model_settings' },
)

export type BranchingModelSettings = Static<typeof BranchingModelSettingsSchema>

export const WorkspaceSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        is_private: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether the workspace is publicly accessible, or whether it is\nprivate to the members and consequently only visible to members.',
          }),
        ),
        links: Type.Optional(
          Type.Object(
            {
              avatar: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              members: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              owners: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              projects: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              repositories: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              snippets: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the workspace.' })),
        slug: Type.Optional(
          Type.String({ description: 'The short label that identifies this workspace.' }),
        ),
        updated_on: Type.Optional(Type.String({ format: 'date-time' })),
        uuid: Type.Optional(Type.String({ description: "The workspace's immutable id." })),
      },
      {
        description:
          'A Bitbucket workspace.\n            Workspaces are used to organize repositories.',
      },
    ),
  ],
  { ref: 'workspace' },
)

export type Workspace = Static<typeof WorkspaceSchema>

export const GroupSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        full_slug: Type.Optional(
          Type.String({
            description:
              "The concatenation of the workspace's slug and the group's slug,\nseparated with a colon (e.g. `acme:developers`)\n",
          }),
        ),
        links: Type.Optional(
          Type.Object(
            {
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String()),
        owner: Type.Optional(AccountSchema),
        slug: Type.Optional(
          Type.String({
            description:
              'The "sluggified" version of the group\'s name. This contains only ASCII\ncharacters and can therefore be slightly different than the name',
          }),
        ),
        workspace: Type.Optional(WorkspaceSchema),
      },
      { description: 'A group object' },
    ),
  ],
  { ref: 'group' },
)

export type Group = Static<typeof GroupSchema>

export const BranchrestrictionSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        groups: Type.Optional(Type.Array(GroupSchema, { minItems: 0 })),
        users: Type.Optional(Type.Array(AccountSchema, { minItems: 0 })),
      },
      { description: 'A branch restriction rule.' },
    ),
  ],
  { ref: 'branchrestriction' },
)

export type Branchrestriction = Static<typeof BranchrestrictionSchema>

export const CommentSchema = Type.Cyclic(
  {
    CommentSchema: Type.Intersect([
      ObjectSchema,
      Type.Object(
        {
          content: Type.Optional(
            Type.Object(
              {
                html: Type.Optional(
                  Type.String({ description: "The user's content rendered as HTML." }),
                ),
                markup: Type.Optional(
                  Type.Union(
                    [Type.Literal('markdown'), Type.Literal('creole'), Type.Literal('plaintext')],
                    {
                      description:
                        'The type of markup language the raw content is to be interpreted in.',
                    },
                  ),
                ),
                raw: Type.Optional(
                  Type.String({ description: 'The text as it was typed by a user.' }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          created_on: Type.Optional(Type.String({ format: 'date-time' })),
          deleted: Type.Optional(Type.Boolean()),
          id: Type.Optional(Type.Integer()),
          inline: Type.Optional(
            Type.Object(
              {
                from: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description: "The comment's anchor line in the old version of the file.",
                  }),
                ),
                path: Type.String({
                  description: 'The path of the file this comment is anchored to.',
                }),
                to: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    description:
                      "The comment's anchor line in the new version of the file. If the 'from' line is also provided, this value will be removed.",
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          links: Type.Optional(
            Type.Object(
              {
                code: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                html: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
                self: Type.Optional(
                  Type.Object(
                    {
                      href: Type.Optional(Type.String({ format: 'uri' })),
                      name: Type.Optional(Type.String()),
                    },
                    {
                      additionalProperties: false,
                      description: 'A link to a resource related to this object.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
          ),
          parent: Type.Optional(Type.Ref('CommentSchema')),
          updated_on: Type.Optional(Type.String({ format: 'date-time' })),
          user: Type.Optional(AccountSchema),
        },
        {
          description:
            'The base type for all comments. This type should be considered abstract. Each of the "commentable" resources defines its own subtypes (e.g. `issue_comment`).',
        },
      ),
    ]),
  },
  'CommentSchema',
  { ref: 'comment' },
)

export type Comment = Static<typeof CommentSchema>

export const CommitCommentSchema = Type.Intersect(
  [
    CommentSchema,
    Type.Object({ commit: Type.Optional(CommitSchema) }, { description: 'A commit comment.' }),
  ],
  { ref: 'commit_comment' },
)

export type CommitComment = Static<typeof CommitCommentSchema>

export const CommitFileSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Union([
        Type.Literal('link'),
        Type.Literal('executable'),
        Type.Literal('subrepository'),
        Type.Literal('binary'),
        Type.Literal('lfs'),
      ]),
    ),
    commit: Type.Optional(CommitSchema),
    escaped_path: Type.Optional(
      Type.String({
        description:
          'The escaped version of the path as it appears in a diff. If the path does not require escaping this will be the same as path.',
      }),
    ),
    path: Type.Optional(Type.String({ description: 'The path in the repository' })),
    type: Type.String(),
  },
  {
    ref: 'commit_file',
    description: 'A file object, representing a file at a commit in a repository',
  },
)

export type CommitFile = Static<typeof CommitFileSchema>

export const CommitstatusSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        description: Type.Optional(
          Type.String({ description: 'A description of the build (e.g. "Unit tests in Bamboo")' }),
        ),
        key: Type.Optional(
          Type.String({
            description:
              'An identifier for the status that\'s unique to\n        its type (current "build" is the only supported type) and the vendor,\n        e.g. BB-DEPLOY',
          }),
        ),
        links: Type.Optional(
          Type.Object(
            {
              commit: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(
          Type.String({ description: 'An identifier for the build itself, e.g. BB-DEPLOY-1' }),
        ),
        refname: Type.Optional(
          Type.String({
            description:
              '\nThe name of the ref that pointed to this commit at the time the status\nobject was created. Note that this the ref may since have moved off of\nthe commit. This optional field can be useful for build systems whose\nbuild triggers and configuration are branch-dependent (e.g. a Pipeline\nbuild).\nIt is legitimate for this field to not be set, or even apply (e.g. a\nstatic linting job).',
          }),
        ),
        state: Type.Optional(
          Type.Union(
            [
              Type.Literal('INPROGRESS'),
              Type.Literal('SUCCESSFUL'),
              Type.Literal('STOPPED'),
              Type.Literal('FAILED'),
            ],
            { description: 'Provides some indication of the status of this commit' },
          ),
        ),
        updated_on: Type.Optional(Type.String({ format: 'date-time' })),
        url: Type.Optional(
          Type.String({
            description:
              'A URL linking back to the vendor or build system, for providing more information about whatever process produced this status. Accepts context variables `repository` and `commit` that Bitbucket will evaluate at runtime whenever at runtime. For example, one could use https://foo.com/builds/{repository.full_name} which Bitbucket will turn into https://foo.com/builds/foo/bar at render time.',
          }),
        ),
        uuid: Type.Optional(Type.String({ description: "The commit status' id." })),
      },
      { description: 'A commit status object.' },
    ),
  ],
  { ref: 'commitstatus' },
)

export type Commitstatus = Static<typeof CommitstatusSchema>

export const ComponentSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String()),
      },
      { description: "A component as defined in a repository's issue tracker." },
    ),
  ],
  { ref: 'component' },
)

export type Component = Static<typeof ComponentSchema>

export const DdevReportSchema = Type.Intersect(
  [ObjectSchema, Type.Any({ description: 'A report for a commit.' })],
  { ref: 'ddev_report' },
)

export type DdevReport = Static<typeof DdevReportSchema>

export const UserLinksSchema = Type.Intersect(
  [
    AccountLinksSchema,
    Type.Object(
      {
        html: Type.Optional(LinkSchema),
        repositories: Type.Optional(LinkSchema),
        self: Type.Optional(LinkSchema),
      },
      { description: 'Links related to a User.' },
    ),
  ],
  { ref: 'user_links' },
)

export type UserLinks = Static<typeof UserLinksSchema>

export const UserSchema = Type.Intersect(
  [
    AccountSchema,
    Type.Object(
      {
        account_id: Type.Optional(Type.String({ description: "The user's Atlassian account ID." })),
        account_status: Type.Optional(
          Type.String({
            description:
              'The status of the account. Currently the only possible value is "active", but more values may be added in the future.',
          }),
        ),
        has_2fa_enabled: Type.Optional(Type.Boolean()),
        is_staff: Type.Optional(Type.Boolean()),
        links: Type.Optional(UserLinksSchema),
        nickname: Type.Optional(
          Type.String({
            description:
              'Account name defined by the owner. Should be used instead of the "username" field. Note that "nickname" cannot be used in place of "username" in URLs and queries, as "nickname" is not guaranteed to be unique.',
          }),
        ),
        website: Type.Optional(Type.String()),
      },
      { description: 'A user object.' },
    ),
  ],
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const DefaultReviewerAndTypeSchema = Type.Object(
  {
    reviewer_type: Type.Optional(Type.String()),
    type: Type.String(),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'default_reviewer_and_type',
    description: 'Object containing a user that is a default reviewer and the type of reviewer',
  },
)

export type DefaultReviewerAndType = Static<typeof DefaultReviewerAndTypeSchema>

export const DeployKeySchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        added_on: Type.Optional(Type.String({ format: 'date-time' })),
        comment: Type.Optional(
          Type.String({ description: 'The comment parsed from the deploy key (if present)' }),
        ),
        key: Type.Optional(Type.String({ description: 'The deploy key value.' })),
        label: Type.Optional(
          Type.String({ description: 'The user-defined label for the deploy key' }),
        ),
        last_used: Type.Optional(Type.String({ format: 'date-time' })),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        owner: Type.Optional(AccountSchema),
        repository: Type.Optional(RepositorySchema),
      },
      { description: 'Represents deploy key for a repository.' },
    ),
  ],
  { ref: 'deploy_key' },
)

export type DeployKey = Static<typeof DeployKeySchema>

export const DeploymentEnvironmentSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        name: Type.Optional(Type.String({ description: 'The name of the environment.' })),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the environment.' })),
      },
      { description: 'A Bitbucket Deployment Environment.' },
    ),
  ],
  { ref: 'deployment_environment' },
)

export type DeploymentEnvironment = Static<typeof DeploymentEnvironmentSchema>

export const DeploymentReleaseSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        commit: Type.Optional(CommitSchema),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the release was created.',
          }),
        ),
        name: Type.Optional(Type.String({ description: 'The name of the release.' })),
        url: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'Link to the pipeline that produced the release.',
          }),
        ),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the release.' })),
      },
      { description: 'A Bitbucket Deployment Release.' },
    ),
  ],
  { ref: 'deployment_release' },
)

export type DeploymentRelease = Static<typeof DeploymentReleaseSchema>

export const DeploymentStateSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({}, { description: 'The representation of the progress state of a deployment.' }),
  ],
  { ref: 'deployment_state' },
)

export type DeploymentState = Static<typeof DeploymentStateSchema>

export const DeploymentSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        environment: Type.Optional(DeploymentEnvironmentSchema),
        release: Type.Optional(DeploymentReleaseSchema),
        state: Type.Optional(DeploymentStateSchema),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the deployment.' })),
      },
      { description: 'A Bitbucket Deployment.' },
    ),
  ],
  { ref: 'deployment' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const DeploymentEnvironmentLockSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        environmentUuid: Type.Optional(
          Type.String({ description: 'The UUID identifying the environment.' }),
        ),
      },
      { description: 'A Bitbucket Deployment Environment Lock.' },
    ),
  ],
  { ref: 'deployment_environment_lock' },
)

export type DeploymentEnvironmentLock = Static<typeof DeploymentEnvironmentLockSchema>

export const DeploymentStateCompletedStatusSchema = Type.Intersect(
  [ObjectSchema, Type.Object({}, { description: 'The status of a completed deployment.' })],
  { ref: 'deployment_state_completed_status' },
)

export type DeploymentStateCompletedStatus = Static<typeof DeploymentStateCompletedStatusSchema>

export const DeploymentStateCompletedSchema = Type.Intersect(
  [
    DeploymentStateSchema,
    Type.Object(
      {
        completion_date: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the deployment completed.',
          }),
        ),
        deployer: Type.Optional(AccountSchema),
        name: Type.Optional(
          Type.Literal('COMPLETED', { description: 'The name of deployment state (COMPLETED).' }),
        ),
        start_date: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the deployment was started.',
          }),
        ),
        status: Type.Optional(DeploymentStateCompletedStatusSchema),
        url: Type.Optional(
          Type.String({ format: 'uri', description: 'Link to the deployment result.' }),
        ),
      },
      { description: 'A Bitbucket Deployment COMPLETED deployment state.' },
    ),
  ],
  { ref: 'deployment_state_completed' },
)

export type DeploymentStateCompleted = Static<typeof DeploymentStateCompletedSchema>

export const DeploymentStateCompletedStatusFailedSchema = Type.Intersect(
  [
    DeploymentStateCompletedStatusSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('FAILED', {
            description: 'The name of the completed deployment status (FAILED).',
          }),
        ),
      },
      { description: 'A FAILED completed deployment status.' },
    ),
  ],
  { ref: 'deployment_state_completed_status_failed' },
)

export type DeploymentStateCompletedStatusFailed = Static<
  typeof DeploymentStateCompletedStatusFailedSchema
>

export const DeploymentStateCompletedStatusStoppedSchema = Type.Intersect(
  [
    DeploymentStateCompletedStatusSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('STOPPED', {
            description: 'The name of the completed deployment status (STOPPED).',
          }),
        ),
      },
      { description: 'A STOPPED completed deployment status.' },
    ),
  ],
  { ref: 'deployment_state_completed_status_stopped' },
)

export type DeploymentStateCompletedStatusStopped = Static<
  typeof DeploymentStateCompletedStatusStoppedSchema
>

export const DeploymentStateCompletedStatusSuccessfulSchema = Type.Intersect(
  [
    DeploymentStateCompletedStatusSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('SUCCESSFUL', {
            description: 'The name of the completed deployment status (SUCCESSFUL).',
          }),
        ),
      },
      { description: 'A SUCCESSFUL completed deployment status.' },
    ),
  ],
  { ref: 'deployment_state_completed_status_successful' },
)

export type DeploymentStateCompletedStatusSuccessful = Static<
  typeof DeploymentStateCompletedStatusSuccessfulSchema
>

export const DeploymentStateInProgressSchema = Type.Intersect(
  [
    DeploymentStateSchema,
    Type.Object(
      {
        deployer: Type.Optional(AccountSchema),
        name: Type.Optional(
          Type.Literal('IN_PROGRESS', {
            description: 'The name of deployment state (IN_PROGRESS).',
          }),
        ),
        start_date: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the deployment was started.',
          }),
        ),
        url: Type.Optional(
          Type.String({ format: 'uri', description: 'Link to the deployment result.' }),
        ),
      },
      { description: 'A Bitbucket Deployment IN_PROGRESS deployment state.' },
    ),
  ],
  { ref: 'deployment_state_in_progress' },
)

export type DeploymentStateInProgress = Static<typeof DeploymentStateInProgressSchema>

export const DeploymentStateUndeployedSchema = Type.Intersect(
  [
    DeploymentStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('UNDEPLOYED', { description: 'The name of deployment state (UNDEPLOYED).' }),
        ),
        trigger_url: Type.Optional(
          Type.String({ format: 'uri', description: 'Link to trigger the deployment.' }),
        ),
      },
      { description: 'A Bitbucket Deployment UNDEPLOYED deployment state.' },
    ),
  ],
  { ref: 'deployment_state_undeployed' },
)

export type DeploymentStateUndeployed = Static<typeof DeploymentStateUndeployedSchema>

export const DeploymentVariableSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        key: Type.Optional(Type.String({ description: 'The unique name of the variable.' })),
        secured: Type.Optional(
          Type.Boolean({
            description:
              'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
          }),
        ),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the variable.' })),
        value: Type.Optional(
          Type.String({
            description:
              'The value of the variable. If the variable is secured, this will be empty.',
          }),
        ),
      },
      { description: 'A Pipelines deployment variable.' },
    ),
  ],
  { ref: 'deployment_variable' },
)

export type DeploymentVariable = Static<typeof DeploymentVariableSchema>

export const DeploymentsDdevDeploymentEnvironmentSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        name: Type.Optional(Type.String({ description: 'The name of the environment.' })),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the environment.' })),
      },
      { description: 'A Bitbucket Deployment Environment.' },
    ),
  ],
  { ref: 'deployments_ddev_deployment_environment' },
)

export type DeploymentsDdevDeploymentEnvironment = Static<
  typeof DeploymentsDdevDeploymentEnvironmentSchema
>

export const DeploymentsDdevDeploymentEnvironmentLockSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        environmentUuid: Type.Optional(
          Type.String({ description: 'The UUID identifying the environment.' }),
        ),
      },
      { description: 'A Bitbucket Deployment Environment Lock.' },
    ),
  ],
  { ref: 'deployments_ddev_deployment_environment_lock' },
)

export type DeploymentsDdevDeploymentEnvironmentLock = Static<
  typeof DeploymentsDdevDeploymentEnvironmentLockSchema
>

export const DeploymentsDdevPaginatedEnvironmentsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(DeploymentsDdevDeploymentEnvironmentSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { ref: 'deployments_ddev_paginated_environments', description: 'A paged list of environments' },
)

export type DeploymentsDdevPaginatedEnvironments = Static<
  typeof DeploymentsDdevPaginatedEnvironmentsSchema
>

export const DeploymentsStgWestDeploymentEnvironmentSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        name: Type.Optional(Type.String({ description: 'The name of the environment.' })),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the environment.' })),
      },
      { description: 'A Bitbucket Deployment Environment.' },
    ),
  ],
  { ref: 'deployments_stg_west_deployment_environment' },
)

export type DeploymentsStgWestDeploymentEnvironment = Static<
  typeof DeploymentsStgWestDeploymentEnvironmentSchema
>

export const DeploymentsStgWestDeploymentEnvironmentLockSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        environmentUuid: Type.Optional(
          Type.String({ description: 'The UUID identifying the environment.' }),
        ),
      },
      { description: 'A Bitbucket Deployment Environment Lock.' },
    ),
  ],
  { ref: 'deployments_stg_west_deployment_environment_lock' },
)

export type DeploymentsStgWestDeploymentEnvironmentLock = Static<
  typeof DeploymentsStgWestDeploymentEnvironmentLockSchema
>

export const DeploymentsStgWestPaginatedEnvironmentsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(DeploymentsStgWestDeploymentEnvironmentSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  {
    ref: 'deployments_stg_west_paginated_environments',
    description: 'A paged list of environments',
  },
)

export type DeploymentsStgWestPaginatedEnvironments = Static<
  typeof DeploymentsStgWestPaginatedEnvironmentsSchema
>

export const DiffstatSchema = Type.Object(
  {
    lines_added: Type.Optional(Type.Integer()),
    lines_removed: Type.Optional(Type.Integer()),
    new: Type.Optional(CommitFileSchema),
    old: Type.Optional(CommitFileSchema),
    status: Type.Optional(
      Type.Union([
        Type.Literal('added'),
        Type.Literal('removed'),
        Type.Literal('modified'),
        Type.Literal('renamed'),
      ]),
    ),
    type: Type.String(),
  },
  {
    ref: 'diffstat',
    description:
      'A diffstat object that includes a summary of changes made to a file between two commits.',
  },
)

export type Diffstat = Static<typeof DiffstatSchema>

export const EffectiveRepoBranchingModelSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        branch_types: Type.Optional(
          Type.Array(
            Type.Object(
              {
                kind: Type.Union(
                  [
                    Type.Literal('feature'),
                    Type.Literal('bugfix'),
                    Type.Literal('release'),
                    Type.Literal('hotfix'),
                  ],
                  { description: 'The kind of branch.' },
                ),
                prefix: Type.String({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                }),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 0,
              maxItems: 4,
              uniqueItems: true,
              description: 'The active branch types.',
            },
          ),
        ),
        development: Type.Optional(
          Type.Object(
            {
              branch: Type.Optional(BranchSchema),
              name: Type.String({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
        production: Type.Optional(
          Type.Object(
            {
              branch: Type.Optional(BranchSchema),
              name: Type.String({
                description:
                  'Name of the target branch. Will be listed here even when the target branch does not exist. Will be `null` if targeting the main branch and the repository is empty.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { description: "A repository's effective branching model" },
    ),
  ],
  { ref: 'effective_repo_branching_model' },
)

export type EffectiveRepoBranchingModel = Static<typeof EffectiveRepoBranchingModelSchema>

export const ErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.Object(
        {
          data: Type.Optional(
            Type.Object({}, { description: 'Optional structured data that is endpoint-specific.' }),
          ),
          detail: Type.Optional(Type.String()),
          message: Type.String(),
        },
        { additionalProperties: false },
      ),
    ),
    type: Type.String(),
  },
  {
    ref: 'error',
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export type Error = Static<typeof ErrorSchema>

export const ExportOptionsSchema = Type.Object(
  {
    include_attachments: Type.Optional(Type.Boolean()),
    project_key: Type.Optional(Type.String()),
    project_name: Type.Optional(Type.String()),
    send_email: Type.Optional(Type.Boolean()),
    type: Type.String(),
  },
  { ref: 'export_options', description: 'Options for issue export.' },
)

export type ExportOptions = Static<typeof ExportOptionsSchema>

export const HookEventSchema = Type.Object(
  {
    category: Type.Optional(Type.String({ description: 'The category this event belongs to.' })),
    description: Type.Optional(
      Type.String({ description: 'More detailed description of the webhook event type.' }),
    ),
    event: Type.Optional(
      Type.Union(
        [
          Type.Literal('pullrequest:changes_request_created'),
          Type.Literal('pullrequest:rejected'),
          Type.Literal('issue:updated'),
          Type.Literal('pullrequest:unapproved'),
          Type.Literal('pullrequest:comment_deleted'),
          Type.Literal('repo:commit_status_updated'),
          Type.Literal('pullrequest:changes_request_removed'),
          Type.Literal('pullrequest:comment_created'),
          Type.Literal('repo:transfer'),
          Type.Literal('pullrequest:fulfilled'),
          Type.Literal('repo:commit_comment_created'),
          Type.Literal('issue:comment_created'),
          Type.Literal('project:updated'),
          Type.Literal('pullrequest:comment_updated'),
          Type.Literal('repo:created'),
          Type.Literal('repo:fork'),
          Type.Literal('repo:updated'),
          Type.Literal('repo:push'),
          Type.Literal('pullrequest:approved'),
          Type.Literal('repo:deleted'),
          Type.Literal('repo:commit_status_created'),
          Type.Literal('repo:imported'),
          Type.Literal('issue:created'),
          Type.Literal('pullrequest:updated'),
          Type.Literal('pullrequest:created'),
        ],
        { description: 'The event identifier.' },
      ),
    ),
    label: Type.Optional(Type.String({ description: 'Summary of the webhook event type.' })),
  },
  {
    ref: 'hook_event',
    additionalProperties: false,
    description: 'An event, associated with a resource or subject type.',
  },
)

export type HookEvent = Static<typeof HookEventSchema>

export const MilestoneSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String()),
      },
      { description: "A milestone as defined in a repository's issue tracker." },
    ),
  ],
  { ref: 'milestone' },
)

export type Milestone = Static<typeof MilestoneSchema>

export const VersionSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String()),
      },
      { description: "A version as defined in a repository's issue tracker." },
    ),
  ],
  { ref: 'version' },
)

export type Version = Static<typeof VersionSchema>

export const IssueSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        assignee: Type.Optional(AccountSchema),
        component: Type.Optional(ComponentSchema),
        content: Type.Optional(
          Type.Object(
            {
              html: Type.Optional(
                Type.String({ description: "The user's content rendered as HTML." }),
              ),
              markup: Type.Optional(
                Type.Union(
                  [Type.Literal('markdown'), Type.Literal('creole'), Type.Literal('plaintext')],
                  {
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  },
                ),
              ),
              raw: Type.Optional(
                Type.String({ description: 'The text as it was typed by a user.' }),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        edited_on: Type.Optional(Type.String({ format: 'date-time' })),
        id: Type.Optional(Type.Integer()),
        kind: Type.Optional(
          Type.Union([
            Type.Literal('bug'),
            Type.Literal('enhancement'),
            Type.Literal('proposal'),
            Type.Literal('task'),
          ]),
        ),
        links: Type.Optional(
          Type.Object(
            {
              attachments: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              comments: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              vote: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              watch: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        milestone: Type.Optional(MilestoneSchema),
        priority: Type.Optional(
          Type.Union([
            Type.Literal('trivial'),
            Type.Literal('minor'),
            Type.Literal('major'),
            Type.Literal('critical'),
            Type.Literal('blocker'),
          ]),
        ),
        reporter: Type.Optional(AccountSchema),
        repository: Type.Optional(RepositorySchema),
        state: Type.Optional(
          Type.Union([
            Type.Literal('new'),
            Type.Literal('open'),
            Type.Literal('resolved'),
            Type.Literal('on hold'),
            Type.Literal('invalid'),
            Type.Literal('duplicate'),
            Type.Literal('wontfix'),
            Type.Literal('closed'),
          ]),
        ),
        title: Type.Optional(Type.String()),
        updated_on: Type.Optional(Type.String({ format: 'date-time' })),
        version: Type.Optional(VersionSchema),
        votes: Type.Optional(Type.Integer()),
      },
      { description: 'An issue.' },
    ),
  ],
  { ref: 'issue' },
)

export type Issue = Static<typeof IssueSchema>

export const IssueAttachmentSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        name: Type.Optional(Type.String()),
      },
      {
        description:
          "An issue file attachment's meta data. Note this does not contain the file's actual contents.",
      },
    ),
  ],
  { ref: 'issue_attachment' },
)

export type IssueAttachment = Static<typeof IssueAttachmentSchema>

export const IssueChangeSchema = Type.Object(
  {
    changes: Type.Optional(
      Type.Object(
        {
          assignee: Type.Optional(
            Type.Object(
              { new: Type.Optional(Type.String()), old: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
          component: Type.Optional(
            Type.Object(
              { new: Type.Optional(Type.String()), old: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
          content: Type.Optional(
            Type.Object(
              { new: Type.Optional(Type.String()), old: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
          kind: Type.Optional(
            Type.Object(
              { new: Type.Optional(Type.String()), old: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
          milestone: Type.Optional(
            Type.Object(
              { new: Type.Optional(Type.String()), old: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
          priority: Type.Optional(
            Type.Object(
              { new: Type.Optional(Type.String()), old: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
          state: Type.Optional(
            Type.Object(
              { new: Type.Optional(Type.String()), old: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
          title: Type.Optional(
            Type.Object(
              { new: Type.Optional(Type.String()), old: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
          version: Type.Optional(
            Type.Object(
              { new: Type.Optional(Type.String()), old: Type.Optional(Type.String()) },
              { additionalProperties: false },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    created_on: Type.Optional(Type.String({ format: 'date-time' })),
    issue: Type.Optional(IssueSchema),
    links: Type.Optional(
      Type.Object(
        {
          issue: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(Type.String({ format: 'uri' })),
                name: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
          self: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(Type.String({ format: 'uri' })),
                name: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    message: Type.Optional(
      Type.Object(
        {
          html: Type.Optional(Type.String({ description: "The user's content rendered as HTML." })),
          markup: Type.Optional(
            Type.Union(
              [Type.Literal('markdown'), Type.Literal('creole'), Type.Literal('plaintext')],
              {
                description: 'The type of markup language the raw content is to be interpreted in.',
              },
            ),
          ),
          raw: Type.Optional(Type.String({ description: 'The text as it was typed by a user.' })),
        },
        { additionalProperties: false },
      ),
    ),
    name: Type.Optional(Type.String()),
    type: Type.String(),
    user: Type.Optional(AccountSchema),
  },
  { ref: 'issue_change', description: 'An issue change.' },
)

export type IssueChange = Static<typeof IssueChangeSchema>

export const IssueCommentSchema = Type.Intersect(
  [
    CommentSchema,
    Type.Object({ issue: Type.Optional(IssueSchema) }, { description: 'A issue comment.' }),
  ],
  { ref: 'issue_comment' },
)

export type IssueComment = Static<typeof IssueCommentSchema>

export const IssueJobStatusSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'The total number of issues already imported/exported' }),
    ),
    pct: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description: 'The percentage of issues already imported/exported',
      }),
    ),
    phase: Type.Optional(Type.String({ description: 'The phase of the import/export job' })),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCEPTED'),
          Type.Literal('STARTED'),
          Type.Literal('RUNNING'),
          Type.Literal('FAILURE'),
        ],
        { description: 'The status of the import/export job' },
      ),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of issues being imported/exported' }),
    ),
    type: Type.Optional(Type.String()),
  },
  {
    ref: 'issue_job_status',
    additionalProperties: false,
    description: 'The status of an import or export job',
  },
)

export type IssueJobStatus = Static<typeof IssueJobStatusSchema>

export const JiraProjectSchema = Type.Intersect(
  [ObjectSchema, Type.Any({ description: 'A Jira Project.' })],
  { ref: 'jira_project' },
)

export type JiraProject = Static<typeof JiraProjectSchema>

export const JiraSiteSchema = Type.Intersect(
  [ObjectSchema, Type.Any({ description: 'A Jira Site.' })],
  { ref: 'jira_site' },
)

export type JiraSite = Static<typeof JiraSiteSchema>

export const PageSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
  },
  { ref: 'page', additionalProperties: false },
)

export type Page = Static<typeof PageSchema>

export const PaginatedAccountsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(AccountSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_accounts',
    additionalProperties: false,
    description: 'A paginated list of accounts.',
  },
)

export type PaginatedAccounts = Static<typeof PaginatedAccountsSchema>

export const ReportAnnotationSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        annotation_type: Type.Optional(
          Type.Union(
            [Type.Literal('VULNERABILITY'), Type.Literal('CODE_SMELL'), Type.Literal('BUG')],
            { description: 'The type of the report.' },
          ),
        ),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the report was created.',
          }),
        ),
        details: Type.Optional(
          Type.String({
            description: 'The details to show to users when clicking on the annotation.',
          }),
        ),
        external_id: Type.Optional(
          Type.String({
            description:
              "ID of the annotation provided by the annotation creator. It can be used to identify the annotation as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the annotation creator for updating or deleting this specific annotation. Needs to be unique.",
          }),
        ),
        line: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'The line number that the annotation should belong to. If no line number is provided, then it will default to 0 and in a pull request it will appear at the top of the file specified by the path field.',
          }),
        ),
        link: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'A URL linking to the annotation in an external tool.',
          }),
        ),
        path: Type.Optional(
          Type.String({
            description:
              'The path of the file on which this annotation should be placed. This is the path of the file relative to the git repository. If no path is provided, then it will appear in the overview modal on all pull requests where the tip of the branch is the given commit, regardless of which files were modified.',
          }),
        ),
        result: Type.Optional(
          Type.Union(
            [
              Type.Literal('PASSED'),
              Type.Literal('FAILED'),
              Type.Literal('SKIPPED'),
              Type.Literal('IGNORED'),
            ],
            { description: 'The state of the report. May be set to PENDING and later updated.' },
          ),
        ),
        severity: Type.Optional(
          Type.Union(
            [
              Type.Literal('CRITICAL'),
              Type.Literal('HIGH'),
              Type.Literal('MEDIUM'),
              Type.Literal('LOW'),
            ],
            { description: 'The severity of the annotation.' },
          ),
        ),
        summary: Type.Optional(Type.String({ description: 'The message to display to users.' })),
        updated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the report was updated.',
          }),
        ),
        uuid: Type.Optional(
          Type.String({ description: 'The UUID that can be used to identify the annotation.' }),
        ),
      },
      { description: 'A report for a commit.' },
    ),
  ],
  { ref: 'report_annotation' },
)

export type ReportAnnotation = Static<typeof ReportAnnotationSchema>

export const PaginatedAnnotationsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(ReportAnnotationSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { ref: 'paginated_annotations', description: 'A paginated list of annotations.' },
)

export type PaginatedAnnotations = Static<typeof PaginatedAnnotationsSchema>

export const PaginatedBranchesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(BranchSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_branches',
    additionalProperties: false,
    description: 'A paginated list of branches.',
  },
)

export type PaginatedBranches = Static<typeof PaginatedBranchesSchema>

export const PaginatedBranchrestrictionsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(BranchrestrictionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_branchrestrictions',
    additionalProperties: false,
    description: 'A paginated list of branch restriction rules.',
  },
)

export type PaginatedBranchrestrictions = Static<typeof PaginatedBranchrestrictionsSchema>

export const PaginatedChangesetSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(BaseCommitSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_changeset',
    additionalProperties: false,
    description: 'A paginated list of commits.',
  },
)

export type PaginatedChangeset = Static<typeof PaginatedChangesetSchema>

export const PaginatedCommitCommentsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(CommitCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_commit_comments',
    additionalProperties: false,
    description: 'A paginated list of commit comments.',
  },
)

export type PaginatedCommitComments = Static<typeof PaginatedCommitCommentsSchema>

export const PaginatedCommitstatusesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(CommitstatusSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_commitstatuses',
    additionalProperties: false,
    description: 'A paginated list of commit status objects.',
  },
)

export type PaginatedCommitstatuses = Static<typeof PaginatedCommitstatusesSchema>

export const PaginatedComponentsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(ComponentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_components',
    additionalProperties: false,
    description: 'A paginated list of issue tracker components.',
  },
)

export type PaginatedComponents = Static<typeof PaginatedComponentsSchema>

export const PaginatedDefaultReviewerAndTypeSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(DefaultReviewerAndTypeSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_default_reviewer_and_type',
    additionalProperties: false,
    description: 'A paginated list of default reviewers with reviewer type.',
  },
)

export type PaginatedDefaultReviewerAndType = Static<typeof PaginatedDefaultReviewerAndTypeSchema>

export const PaginatedDeployKeysSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(DeployKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_deploy_keys',
    additionalProperties: false,
    description: 'A paginated list of deploy keys.',
  },
)

export type PaginatedDeployKeys = Static<typeof PaginatedDeployKeysSchema>

export const PaginatedDeploymentVariableSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(DeploymentVariableSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { ref: 'paginated_deployment_variable', description: 'A paged list of deployment variables.' },
)

export type PaginatedDeploymentVariable = Static<typeof PaginatedDeploymentVariableSchema>

export const PaginatedDeploymentsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(DeploymentSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
  },
  { ref: 'paginated_deployments', description: 'A paged list of deployments' },
)

export type PaginatedDeployments = Static<typeof PaginatedDeploymentsSchema>

export const PaginatedDiffstatsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 500 with 5000 being the maximum allowed value.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(DiffstatSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_diffstats',
    additionalProperties: false,
    description: 'A paginated list of diffstats.',
  },
)

export type PaginatedDiffstats = Static<typeof PaginatedDiffstatsSchema>

export const PaginatedEnvironmentsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(DeploymentEnvironmentSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { ref: 'paginated_environments', description: 'A paged list of environments' },
)

export type PaginatedEnvironments = Static<typeof PaginatedEnvironmentsSchema>

export const PaginatedFilesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(CommitFileSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_files',
    additionalProperties: false,
    description: 'A paginated list of commit_file objects.',
  },
)

export type PaginatedFiles = Static<typeof PaginatedFilesSchema>

export const PaginatedHookEventsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(HookEventSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_hook_events',
    additionalProperties: false,
    description: 'A paginated list of webhook types available to subscribe on.',
  },
)

export type PaginatedHookEvents = Static<typeof PaginatedHookEventsSchema>

export const PaginatedIssueAttachmentsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(IssueAttachmentSchema, { minItems: 0 })),
  },
  {
    ref: 'paginated_issue_attachments',
    additionalProperties: false,
    description: 'A paginated list of issue attachments.',
  },
)

export type PaginatedIssueAttachments = Static<typeof PaginatedIssueAttachmentsSchema>

export const PaginatedIssueCommentsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(IssueCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_issue_comments',
    additionalProperties: false,
    description: 'A paginated list of issue comments.',
  },
)

export type PaginatedIssueComments = Static<typeof PaginatedIssueCommentsSchema>

export const PaginatedIssuesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(IssueSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_issues',
    additionalProperties: false,
    description: 'A paginated list of issues.',
  },
)

export type PaginatedIssues = Static<typeof PaginatedIssuesSchema>

export const PaginatedLogEntriesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(IssueChangeSchema, { minItems: 0 })),
  },
  {
    ref: 'paginated_log_entries',
    additionalProperties: false,
    description: 'A paginated list of issue changes.',
  },
)

export type PaginatedLogEntries = Static<typeof PaginatedLogEntriesSchema>

export const PaginatedMilestonesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(MilestoneSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_milestones',
    additionalProperties: false,
    description: 'A paginated list of issue tracker milestones.',
  },
)

export type PaginatedMilestones = Static<typeof PaginatedMilestonesSchema>

export const PipelineCacheSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the cache was created.',
          }),
        ),
        file_size_bytes: Type.Optional(
          Type.Integer({
            description: 'The size of the file containing the archive of the cache.',
          }),
        ),
        key_hash: Type.Optional(Type.String({ description: 'The key hash of the cache version.' })),
        name: Type.Optional(Type.String({ description: 'The name of the cache.' })),
        path: Type.Optional(
          Type.String({ description: 'The path where the cache contents were retrieved from.' }),
        ),
        pipeline_uuid: Type.Optional(
          Type.String({ description: 'The UUID of the pipeline that created the cache.' }),
        ),
        step_uuid: Type.Optional(
          Type.String({ description: 'The uuid of the step that created the cache.' }),
        ),
        uuid: Type.Optional(
          Type.String({ description: 'The UUID identifying the pipeline cache.' }),
        ),
      },
      { description: 'A representation of metadata for a pipeline cache for given repository.' },
    ),
  ],
  { ref: 'pipeline_cache' },
)

export type PipelineCache = Static<typeof PipelineCacheSchema>

export const PaginatedPipelineCachesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineCacheSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_caches', description: 'A paged list of pipeline caches' },
)

export type PaginatedPipelineCaches = Static<typeof PaginatedPipelineCachesSchema>

export const PipelineSshPublicKeySchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        key: Type.Optional(Type.String({ description: 'The base64 encoded public key.' })),
        key_type: Type.Optional(Type.String({ description: 'The type of the public key.' })),
        md5_fingerprint: Type.Optional(
          Type.String({ description: 'The MD5 fingerprint of the public key.' }),
        ),
        sha256_fingerprint: Type.Optional(
          Type.String({ description: 'The SHA-256 fingerprint of the public key.' }),
        ),
      },
      { description: 'A Pipelines known host public key.' },
    ),
  ],
  { ref: 'pipeline_ssh_public_key' },
)

export type PipelineSshPublicKey = Static<typeof PipelineSshPublicKeySchema>

export const PipelineKnownHostSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        hostname: Type.Optional(Type.String({ description: 'The hostname of the known host.' })),
        public_key: Type.Optional(PipelineSshPublicKeySchema),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the known host.' })),
      },
      { description: 'A Pipelines known host.' },
    ),
  ],
  { ref: 'pipeline_known_host' },
)

export type PipelineKnownHost = Static<typeof PipelineKnownHostSchema>

export const PaginatedPipelineKnownHostsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineKnownHostSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_known_hosts', description: 'A paged list of known hosts.' },
)

export type PaginatedPipelineKnownHosts = Static<typeof PaginatedPipelineKnownHostsSchema>

export const PipelineScheduleExecutionSchema = Type.Intersect(
  [ObjectSchema, Type.Object({}, { description: 'A Pipelines schedule execution.' })],
  { ref: 'pipeline_schedule_execution' },
)

export type PipelineScheduleExecution = Static<typeof PipelineScheduleExecutionSchema>

export const PaginatedPipelineScheduleExecutionsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineScheduleExecutionSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  {
    ref: 'paginated_pipeline_schedule_executions',
    description: 'A paged list of the executions of a schedule.',
  },
)

export type PaginatedPipelineScheduleExecutions = Static<
  typeof PaginatedPipelineScheduleExecutionsSchema
>

export const PipelineSelectorSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        pattern: Type.Optional(
          Type.String({ description: 'The name of the matching pipeline definition.' }),
        ),
        type: Type.Optional(
          Type.Union(
            [
              Type.Literal('branches'),
              Type.Literal('tags'),
              Type.Literal('bookmarks'),
              Type.Literal('default'),
              Type.Literal('custom'),
            ],
            { description: 'The type of selector.' },
          ),
        ),
      },
      {
        description:
          'A representation of the selector that was used to identify the pipeline in the YML file.',
      },
    ),
  ],
  { ref: 'pipeline_selector' },
)

export type PipelineSelector = Static<typeof PipelineSelectorSchema>

export const PipelineTargetSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({}, { description: 'A representation of the target that a pipeline executes on.' }),
  ],
  { ref: 'pipeline_target' },
)

export type PipelineTarget = Static<typeof PipelineTargetSchema>

export const PipelineScheduleSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the schedule was created.',
          }),
        ),
        cron_pattern: Type.Optional(
          Type.String({ description: 'The cron expression that the schedule applies.' }),
        ),
        enabled: Type.Optional(Type.Boolean({ description: 'Whether the schedule is enabled.' })),
        selector: Type.Optional(PipelineSelectorSchema),
        target: Type.Optional(PipelineTargetSchema),
        updated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the schedule was updated.',
          }),
        ),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the schedule.' })),
      },
      { description: 'A Pipelines schedule.' },
    ),
  ],
  { ref: 'pipeline_schedule' },
)

export type PipelineSchedule = Static<typeof PipelineScheduleSchema>

export const PaginatedPipelineSchedulesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineScheduleSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_schedules', description: 'A paged list of schedules' },
)

export type PaginatedPipelineSchedules = Static<typeof PaginatedPipelineSchedulesSchema>

export const PipelineImageSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'The email needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the image. If the image is hosted on DockerHub the short name can be used, otherwise the fully qualified name is required here.',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'The password needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'The username needed to authenticate with the Docker registry. Only required when using a private Docker image.',
      }),
    ),
  },
  {
    ref: 'pipeline_image',
    description:
      'The definition of a Docker image that can be used for a Bitbucket Pipelines step execution context.',
  },
)

export type PipelineImage = Static<typeof PipelineImageSchema>

export const PipelineCommandSchema = Type.Object(
  {
    command: Type.Optional(Type.String({ description: 'The executable command.' })),
    name: Type.Optional(Type.String({ description: 'The name of the command.' })),
  },
  { ref: 'pipeline_command', description: 'An executable pipeline command.' },
)

export type PipelineCommand = Static<typeof PipelineCommandSchema>

export const PipelineStepStateSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {},
      { description: 'The representation of the progress state of a pipeline step.' },
    ),
  ],
  { ref: 'pipeline_step_state' },
)

export type PipelineStepState = Static<typeof PipelineStepStateSchema>

export const PipelineStepSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        completed_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The timestamp when the step execution was completed. This is not set if the step is still in progress.',
          }),
        ),
        image: Type.Optional(PipelineImageSchema),
        script_commands: Type.Optional(
          Type.Array(PipelineCommandSchema, {
            description:
              'The list of build commands. These commands are executed in the build container.',
          }),
        ),
        setup_commands: Type.Optional(
          Type.Array(PipelineCommandSchema, {
            description:
              'The list of commands that are executed as part of the setup phase of the build. These commands are executed outside the build container.',
          }),
        ),
        started_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "The timestamp when the step execution was started. This is not set when the step hasn't executed yet.",
          }),
        ),
        state: Type.Optional(PipelineStepStateSchema),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the step.' })),
      },
      {
        description:
          'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
      },
    ),
  ],
  { ref: 'pipeline_step' },
)

export type PipelineStep = Static<typeof PipelineStepSchema>

export const PaginatedPipelineStepsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineStepSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_steps', description: 'A paged list of pipeline steps.' },
)

export type PaginatedPipelineSteps = Static<typeof PaginatedPipelineStepsSchema>

export const PipelineVariableSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        key: Type.Optional(Type.String({ description: 'The unique name of the variable.' })),
        secured: Type.Optional(
          Type.Boolean({
            description:
              'If true, this variable will be treated as secured. The value will never be exposed in the logs or the REST API.',
          }),
        ),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the variable.' })),
        value: Type.Optional(
          Type.String({
            description:
              'The value of the variable. If the variable is secured, this will be empty.',
          }),
        ),
      },
      { description: 'A Pipelines variable.' },
    ),
  ],
  { ref: 'pipeline_variable' },
)

export type PipelineVariable = Static<typeof PipelineVariableSchema>

export const PaginatedPipelineVariablesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineVariableSchema, {
        minItems: 0,
        description: 'The values of the current page.',
      }),
    ),
  },
  { ref: 'paginated_pipeline_variables', description: 'A paged list of variables.' },
)

export type PaginatedPipelineVariables = Static<typeof PaginatedPipelineVariablesSchema>

export const PipelineStateSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({}, { description: 'The representation of the progress state of a pipeline.' }),
  ],
  { ref: 'pipeline_state' },
)

export type PipelineState = Static<typeof PipelineStateSchema>

export const PipelineTriggerSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object({}, { description: 'A representation of the trigger used for a pipeline.' }),
  ],
  { ref: 'pipeline_trigger' },
)

export type PipelineTrigger = Static<typeof PipelineTriggerSchema>

export const PipelineSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        build_number: Type.Optional(
          Type.Integer({ description: 'The build number of the pipeline.' }),
        ),
        build_seconds_used: Type.Optional(
          Type.Integer({ description: 'The number of build seconds used by this pipeline.' }),
        ),
        completed_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The timestamp when the Pipeline was completed. This is not set if the pipeline is still in progress.',
          }),
        ),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the pipeline was created.',
          }),
        ),
        creator: Type.Optional(AccountSchema),
        repository: Type.Optional(RepositorySchema),
        state: Type.Optional(PipelineStateSchema),
        target: Type.Optional(PipelineTargetSchema),
        trigger: Type.Optional(PipelineTriggerSchema),
        uuid: Type.Optional(Type.String({ description: 'The UUID identifying the pipeline.' })),
      },
      { description: 'A Bitbucket Pipeline. This represents an actual pipeline result.' },
    ),
  ],
  { ref: 'pipeline' },
)

export type Pipeline = Static<typeof PipelineSchema>

export const PaginatedPipelinesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(PipelineSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
  },
  { ref: 'paginated_pipelines', description: 'A paged list of pipelines' },
)

export type PaginatedPipelines = Static<typeof PaginatedPipelinesSchema>

export const ProjectDeployKeySchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        added_on: Type.Optional(Type.String({ format: 'date-time' })),
        comment: Type.Optional(
          Type.String({ description: 'The comment parsed from the deploy key (if present)' }),
        ),
        created_by: Type.Optional(AccountSchema),
        key: Type.Optional(Type.String({ description: 'The deploy key value.' })),
        label: Type.Optional(
          Type.String({ description: 'The user-defined label for the deploy key' }),
        ),
        last_used: Type.Optional(Type.String({ format: 'date-time' })),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        project: Type.Optional(ProjectSchema),
      },
      { description: 'Represents deploy key for a project.' },
    ),
  ],
  { ref: 'project_deploy_key' },
)

export type ProjectDeployKey = Static<typeof ProjectDeployKeySchema>

export const PaginatedProjectDeployKeysSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(ProjectDeployKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_project_deploy_keys',
    additionalProperties: false,
    description: 'A paginated list of project deploy keys.',
  },
)

export type PaginatedProjectDeployKeys = Static<typeof PaginatedProjectDeployKeysSchema>

export const PaginatedProjectsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(ProjectSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_projects',
    additionalProperties: false,
    description: 'A paginated list of projects',
  },
)

export type PaginatedProjects = Static<typeof PaginatedProjectsSchema>

export const PullrequestEndpointSchema = Type.Object(
  {
    branch: Type.Optional(
      Type.Object(
        {
          default_merge_strategy: Type.Optional(
            Type.String({
              description:
                'The default merge strategy, when this endpoint is the destination of the pull request.',
            }),
          ),
          merge_strategies: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('merge_commit'),
                Type.Literal('squash'),
                Type.Literal('fast_forward'),
              ]),
              {
                description:
                  'Available merge strategies, when this endpoint is the destination of the pull request.',
              },
            ),
          ),
          name: Type.Optional(Type.String()),
        },
        { additionalProperties: false },
      ),
    ),
    commit: Type.Optional(
      Type.Object(
        { hash: Type.Optional(Type.String({ pattern: '[0-9a-f]{7,}?' })) },
        { additionalProperties: false },
      ),
    ),
    repository: Type.Optional(RepositorySchema),
  },
  { ref: 'pullrequest_endpoint', additionalProperties: false },
)

export type PullrequestEndpoint = Static<typeof PullrequestEndpointSchema>

export const PullrequestSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        author: Type.Optional(AccountSchema),
        close_source_branch: Type.Optional(
          Type.Boolean({
            description:
              'A boolean flag indicating if merging the pull request closes the source branch.',
          }),
        ),
        closed_by: Type.Optional(AccountSchema),
        comment_count: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'The number of comments for a specific pull request.',
          }),
        ),
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The ISO8601 timestamp the request was created.',
          }),
        ),
        destination: Type.Optional(PullrequestEndpointSchema),
        id: Type.Optional(
          Type.Integer({
            description:
              "The pull request's unique ID. Note that pull request IDs are only unique within their associated repository.",
          }),
        ),
        links: Type.Optional(
          Type.Object(
            {
              activity: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              approve: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              comments: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              commits: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              decline: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              diff: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              diffstat: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              merge: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        merge_commit: Type.Optional(
          Type.Object(
            { hash: Type.Optional(Type.String({ pattern: '[0-9a-f]{7,}?' })) },
            { additionalProperties: false },
          ),
        ),
        participants: Type.Optional(
          Type.Array(ParticipantSchema, {
            description:
              "        The list of users that are collaborating on this pull request.\n        Collaborators are user that:\n\n        * are added to the pull request as a reviewer (part of the reviewers\n          list)\n        * are not explicit reviewers, but have commented on the pull request\n        * are not explicit reviewers, but have approved the pull request\n\n        Each user is wrapped in an object that indicates the user's role and\n        whether they have approved the pull request. For performance reasons,\n        the API only returns this list when an API requests a pull request by\n        id.\n        ",
          }),
        ),
        reason: Type.Optional(
          Type.String({
            description:
              'Explains why a pull request was declined. This field is only applicable to pull requests in rejected state.',
          }),
        ),
        rendered: Type.Optional(
          Type.Object(
            {
              description: Type.Optional(
                Type.Object(
                  {
                    html: Type.Optional(
                      Type.String({ description: "The user's content rendered as HTML." }),
                    ),
                    markup: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('markdown'),
                          Type.Literal('creole'),
                          Type.Literal('plaintext'),
                        ],
                        {
                          description:
                            'The type of markup language the raw content is to be interpreted in.',
                        },
                      ),
                    ),
                    raw: Type.Optional(
                      Type.String({ description: 'The text as it was typed by a user.' }),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
              reason: Type.Optional(
                Type.Object(
                  {
                    html: Type.Optional(
                      Type.String({ description: "The user's content rendered as HTML." }),
                    ),
                    markup: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('markdown'),
                          Type.Literal('creole'),
                          Type.Literal('plaintext'),
                        ],
                        {
                          description:
                            'The type of markup language the raw content is to be interpreted in.',
                        },
                      ),
                    ),
                    raw: Type.Optional(
                      Type.String({ description: 'The text as it was typed by a user.' }),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
              title: Type.Optional(
                Type.Object(
                  {
                    html: Type.Optional(
                      Type.String({ description: "The user's content rendered as HTML." }),
                    ),
                    markup: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('markdown'),
                          Type.Literal('creole'),
                          Type.Literal('plaintext'),
                        ],
                        {
                          description:
                            'The type of markup language the raw content is to be interpreted in.',
                        },
                      ),
                    ),
                    raw: Type.Optional(
                      Type.String({ description: 'The text as it was typed by a user.' }),
                    ),
                  },
                  { additionalProperties: false },
                ),
              ),
            },
            {
              additionalProperties: false,
              description:
                'User provided pull request text, interpreted in a markup language and rendered in HTML',
            },
          ),
        ),
        reviewers: Type.Optional(
          Type.Array(AccountSchema, {
            description:
              "The list of users that were added as reviewers on this pull request when it was created. For performance reasons, the API only includes this list on a pull request's `self` URL.",
          }),
        ),
        source: Type.Optional(PullrequestEndpointSchema),
        state: Type.Optional(
          Type.Union(
            [
              Type.Literal('OPEN'),
              Type.Literal('MERGED'),
              Type.Literal('DECLINED'),
              Type.Literal('SUPERSEDED'),
            ],
            { description: "The pull request's current status." },
          ),
        ),
        summary: Type.Optional(
          Type.Object(
            {
              html: Type.Optional(
                Type.String({ description: "The user's content rendered as HTML." }),
              ),
              markup: Type.Optional(
                Type.Union(
                  [Type.Literal('markdown'), Type.Literal('creole'), Type.Literal('plaintext')],
                  {
                    description:
                      'The type of markup language the raw content is to be interpreted in.',
                  },
                ),
              ),
              raw: Type.Optional(
                Type.String({ description: 'The text as it was typed by a user.' }),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        task_count: Type.Optional(
          Type.Integer({
            minimum: 0,
            description: 'The number of open tasks for a specific pull request.',
          }),
        ),
        title: Type.Optional(Type.String({ description: 'Title of the pull request.' })),
        updated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The ISO8601 timestamp the request was last updated.',
          }),
        ),
      },
      { description: 'A pull request object.' },
    ),
  ],
  { ref: 'pullrequest' },
)

export type Pullrequest = Static<typeof PullrequestSchema>

export const PullrequestCommentSchema = Type.Intersect(
  [
    CommentSchema,
    Type.Object(
      { pullrequest: Type.Optional(PullrequestSchema) },
      { description: 'A pullrequest comment.' },
    ),
  ],
  { ref: 'pullrequest_comment' },
)

export type PullrequestComment = Static<typeof PullrequestCommentSchema>

export const PaginatedPullrequestCommentsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(PullrequestCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_pullrequest_comments',
    additionalProperties: false,
    description: 'A paginated list of pullrequest comments.',
  },
)

export type PaginatedPullrequestComments = Static<typeof PaginatedPullrequestCommentsSchema>

export const PaginatedPullrequestsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(PullrequestSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_pullrequests',
    additionalProperties: false,
    description: 'A paginated list of pullrequests.',
  },
)

export type PaginatedPullrequests = Static<typeof PaginatedPullrequestsSchema>

export const PaginatedRefsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(RefSchema, { minItems: 0, uniqueItems: true })),
  },
  { ref: 'paginated_refs', additionalProperties: false, description: 'A paginated list of refs.' },
)

export type PaginatedRefs = Static<typeof PaginatedRefsSchema>

export const ReportDataSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({ description: 'A string describing what this data field represents.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('BOOLEAN'),
          Type.Literal('DATE'),
          Type.Literal('DURATION'),
          Type.Literal('LINK'),
          Type.Literal('NUMBER'),
          Type.Literal('PERCENTAGE'),
          Type.Literal('TEXT'),
        ],
        {
          description:
            'The type of data contained in the value field. If not provided, then the value will be detected as a boolean, number or string.',
        },
      ),
    ),
    value: Type.Optional(Type.Object({}, { description: 'The value of the data element.' })),
  },
  {
    ref: 'report_data',
    description: 'A key-value element that will be displayed along with the report.',
  },
)

export type ReportData = Static<typeof ReportDataSchema>

export const ReportSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        created_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the report was created.',
          }),
        ),
        data: Type.Optional(
          Type.Array(ReportDataSchema, {
            description:
              'An array of data fields to display information on the report. Maximum 10.',
          }),
        ),
        details: Type.Optional(
          Type.String({ description: 'A string to describe the purpose of the report.' }),
        ),
        external_id: Type.Optional(
          Type.String({
            description:
              "ID of the report provided by the report creator. It can be used to identify the report as an alternative to it's generated uuid. It is not used by Bitbucket, but only by the report creator for updating or deleting this specific report. Needs to be unique.",
          }),
        ),
        link: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'A URL linking to the results of the report in an external tool.',
          }),
        ),
        logo_url: Type.Optional(
          Type.String({
            format: 'uri',
            description:
              'A URL to the report logo. If none is provided, the default insights logo will be used.',
          }),
        ),
        remote_link_enabled: Type.Optional(
          Type.Boolean({
            description:
              'If enabled, a remote link is created in Jira for the issue associated with the commit the report belongs to.',
          }),
        ),
        report_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('SECURITY'),
              Type.Literal('COVERAGE'),
              Type.Literal('TEST'),
              Type.Literal('BUG'),
            ],
            { description: 'The type of the report.' },
          ),
        ),
        reporter: Type.Optional(
          Type.String({
            description: 'A string to describe the tool or company who created the report.',
          }),
        ),
        result: Type.Optional(
          Type.Union([Type.Literal('PASSED'), Type.Literal('FAILED'), Type.Literal('PENDING')], {
            description: 'The state of the report. May be set to PENDING and later updated.',
          }),
        ),
        title: Type.Optional(Type.String({ description: 'The title of the report.' })),
        updated_on: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The timestamp when the report was updated.',
          }),
        ),
        uuid: Type.Optional(
          Type.String({ description: 'The UUID that can be used to identify the report.' }),
        ),
      },
      { description: 'A report for a commit.' },
    ),
  ],
  { ref: 'report' },
)

export type Report = Static<typeof ReportSchema>

export const PaginatedReportsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(ReportSchema, { minItems: 0, description: 'The values of the current page.' }),
    ),
  },
  { ref: 'paginated_reports', description: 'A paginated list of reports.' },
)

export type PaginatedReports = Static<typeof PaginatedReportsSchema>

export const PaginatedRepositoriesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(RepositorySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_repositories',
    additionalProperties: false,
    description: 'A paginated list of repositories.',
  },
)

export type PaginatedRepositories = Static<typeof PaginatedRepositoriesSchema>

export const RepositoryGroupPermissionSchema = Type.Object(
  {
    group: Type.Optional(GroupSchema),
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(Type.String({ format: 'uri' })),
                name: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    permission: Type.Optional(
      Type.Union([
        Type.Literal('read'),
        Type.Literal('write'),
        Type.Literal('admin'),
        Type.Literal('none'),
      ]),
    ),
    repository: Type.Optional(RepositorySchema),
    type: Type.String(),
  },
  {
    ref: 'repository_group_permission',
    description: "A group's permission for a given repository.",
  },
)

export type RepositoryGroupPermission = Static<typeof RepositoryGroupPermissionSchema>

export const PaginatedRepositoryGroupPermissionsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(RepositoryGroupPermissionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_repository_group_permissions',
    additionalProperties: false,
    description: 'A paginated list of repository group permissions.',
  },
)

export type PaginatedRepositoryGroupPermissions = Static<
  typeof PaginatedRepositoryGroupPermissionsSchema
>

export const RepositoryPermissionSchema = Type.Object(
  {
    permission: Type.Optional(
      Type.Union([
        Type.Literal('read'),
        Type.Literal('write'),
        Type.Literal('admin'),
        Type.Literal('none'),
      ]),
    ),
    repository: Type.Optional(RepositorySchema),
    type: Type.String(),
    user: Type.Optional(UserSchema),
  },
  { ref: 'repository_permission', description: "A user's permission for a given repository." },
)

export type RepositoryPermission = Static<typeof RepositoryPermissionSchema>

export const PaginatedRepositoryPermissionsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(RepositoryPermissionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_repository_permissions',
    additionalProperties: false,
    description: 'A paginated list of repository permissions.',
  },
)

export type PaginatedRepositoryPermissions = Static<typeof PaginatedRepositoryPermissionsSchema>

export const RepositoryUserPermissionSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Object(
        {
          self: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(Type.String({ format: 'uri' })),
                name: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    permission: Type.Optional(
      Type.Union([
        Type.Literal('read'),
        Type.Literal('write'),
        Type.Literal('admin'),
        Type.Literal('none'),
      ]),
    ),
    repository: Type.Optional(RepositorySchema),
    type: Type.String(),
    user: Type.Optional(UserSchema),
  },
  {
    ref: 'repository_user_permission',
    description: "A user's direct permission for a given repository.",
  },
)

export type RepositoryUserPermission = Static<typeof RepositoryUserPermissionSchema>

export const PaginatedRepositoryUserPermissionsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(RepositoryUserPermissionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_repository_user_permissions',
    additionalProperties: false,
    description: 'A paginated list of repository user permissions.',
  },
)

export type PaginatedRepositoryUserPermissions = Static<
  typeof PaginatedRepositoryUserPermissionsSchema
>

export const SnippetSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        creator: Type.Optional(AccountSchema),
        id: Type.Optional(Type.Integer({ minimum: 0 })),
        is_private: Type.Optional(Type.Boolean()),
        owner: Type.Optional(AccountSchema),
        scm: Type.Optional(
          Type.Literal('git', { description: 'The DVCS used to store the snippet.' }),
        ),
        title: Type.Optional(Type.String()),
        updated_on: Type.Optional(Type.String({ format: 'date-time' })),
      },
      { description: 'A snippet object.' },
    ),
  ],
  { ref: 'snippet' },
)

export type Snippet = Static<typeof SnippetSchema>

export const SnippetCommentSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        snippet: Type.Optional(SnippetSchema),
      },
      { description: 'A comment on a snippet.' },
    ),
  ],
  { ref: 'snippet_comment' },
)

export type SnippetComment = Static<typeof SnippetCommentSchema>

export const PaginatedSnippetCommentsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(SnippetCommentSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_snippet_comments',
    additionalProperties: false,
    description: 'A paginated list of snippet comments.',
  },
)

export type PaginatedSnippetComments = Static<typeof PaginatedSnippetCommentsSchema>

export const SnippetCommitSchema = Type.Intersect(
  [
    BaseCommitSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              diff: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              html: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        snippet: Type.Optional(SnippetSchema),
      },
      { description: '' },
    ),
  ],
  { ref: 'snippet_commit' },
)

export type SnippetCommit = Static<typeof SnippetCommitSchema>

export const PaginatedSnippetCommitSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(SnippetCommitSchema, { minItems: 0 })),
  },
  {
    ref: 'paginated_snippet_commit',
    additionalProperties: false,
    description: 'A paginated list of snippet commits.',
  },
)

export type PaginatedSnippetCommit = Static<typeof PaginatedSnippetCommitSchema>

export const PaginatedSnippetsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(SnippetSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_snippets',
    additionalProperties: false,
    description: 'A paginated list of snippets.',
  },
)

export type PaginatedSnippets = Static<typeof PaginatedSnippetsSchema>

export const SshKeySchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        comment: Type.Optional(
          Type.String({ description: 'The comment parsed from the SSH key (if present)' }),
        ),
        created_on: Type.Optional(Type.String({ format: 'date-time' })),
        key: Type.Optional(
          Type.String({ description: 'The SSH public key value in OpenSSH format.' }),
        ),
        label: Type.Optional(
          Type.String({ description: 'The user-defined label for the SSH key' }),
        ),
        last_used: Type.Optional(Type.String({ format: 'date-time' })),
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        uuid: Type.Optional(Type.String({ description: "The SSH key's immutable ID." })),
      },
      { description: 'Base type for representing SSH public keys.' },
    ),
  ],
  { ref: 'ssh_key' },
)

export type SshKey = Static<typeof SshKeySchema>

export const SshAccountKeySchema = Type.Intersect(
  [
    SshKeySchema,
    Type.Object(
      { owner: Type.Optional(AccountSchema) },
      { description: 'Represents an SSH public key for a user.' },
    ),
  ],
  { ref: 'ssh_account_key' },
)

export type SshAccountKey = Static<typeof SshAccountKeySchema>

export const PaginatedSshUserKeysSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(SshAccountKeySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_ssh_user_keys',
    additionalProperties: false,
    description: 'A paginated list of SSH keys.',
  },
)

export type PaginatedSshUserKeys = Static<typeof PaginatedSshUserKeysSchema>

export const TagSchema = Type.Intersect(
  [
    RefSchema,
    Type.Object(
      {
        date: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date that the tag was created, if available',
          }),
        ),
        message: Type.Optional(
          Type.String({ description: 'The message associated with the tag, if available.' }),
        ),
        tagger: Type.Optional(AuthorSchema),
      },
      { description: 'A tag object, representing a tag in a repository.' },
    ),
  ],
  { ref: 'tag' },
)

export type Tag = Static<typeof TagSchema>

export const PaginatedTagsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(TagSchema, { minItems: 0, uniqueItems: true })),
  },
  { ref: 'paginated_tags', additionalProperties: false, description: 'A paginated list of tags.' },
)

export type PaginatedTags = Static<typeof PaginatedTagsSchema>

export const TreeentrySchema = Type.Object(
  {
    commit: Type.Optional(CommitSchema),
    path: Type.Optional(Type.String({ description: 'The path in the repository' })),
    type: Type.String(),
  },
  {
    ref: 'treeentry',
    description:
      "Base type for most resource objects. It defines the common `type` element that identifies an object's type. It also identifies the element as Swagger's `discriminator`.",
  },
)

export type Treeentry = Static<typeof TreeentrySchema>

export const PaginatedTreeentriesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(TreeentrySchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_treeentries',
    additionalProperties: false,
    description: 'A paginated list of commit_file and/or commit_directory objects.',
  },
)

export type PaginatedTreeentries = Static<typeof PaginatedTreeentriesSchema>

export const PaginatedVersionsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(VersionSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_versions',
    additionalProperties: false,
    description: 'A paginated list of issue tracker versions.',
  },
)

export type PaginatedVersions = Static<typeof PaginatedVersionsSchema>

export const WebhookSubscriptionSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        active: Type.Optional(Type.Boolean()),
        created_at: Type.Optional(Type.String({ format: 'date-time' })),
        description: Type.Optional(
          Type.String({ description: 'A user-defined description of the webhook.' }),
        ),
        events: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('pullrequest:changes_request_created'),
              Type.Literal('pullrequest:rejected'),
              Type.Literal('issue:updated'),
              Type.Literal('pullrequest:unapproved'),
              Type.Literal('pullrequest:comment_deleted'),
              Type.Literal('repo:commit_status_updated'),
              Type.Literal('pullrequest:changes_request_removed'),
              Type.Literal('pullrequest:comment_created'),
              Type.Literal('repo:transfer'),
              Type.Literal('pullrequest:fulfilled'),
              Type.Literal('repo:commit_comment_created'),
              Type.Literal('issue:comment_created'),
              Type.Literal('project:updated'),
              Type.Literal('pullrequest:comment_updated'),
              Type.Literal('repo:created'),
              Type.Literal('repo:fork'),
              Type.Literal('repo:updated'),
              Type.Literal('repo:push'),
              Type.Literal('pullrequest:approved'),
              Type.Literal('repo:deleted'),
              Type.Literal('repo:commit_status_created'),
              Type.Literal('repo:imported'),
              Type.Literal('issue:created'),
              Type.Literal('pullrequest:updated'),
              Type.Literal('pullrequest:created'),
            ]),
            {
              minItems: 1,
              uniqueItems: true,
              description: 'The events this webhook is subscribed to.',
            },
          ),
        ),
        subject: Type.Optional(ObjectSchema),
        subject_type: Type.Optional(
          Type.Union([Type.Literal('repository'), Type.Literal('workspace')], {
            description:
              'The type of entity. Set to either `repository` or `workspace` based on where the subscription is defined.',
          }),
        ),
        url: Type.Optional(
          Type.String({ format: 'uri', description: 'The URL events get delivered to.' }),
        ),
        uuid: Type.Optional(Type.String({ description: "The webhook's id" })),
      },
      { description: 'A Webhook subscription.' },
    ),
  ],
  { ref: 'webhook_subscription' },
)

export type WebhookSubscription = Static<typeof WebhookSubscriptionSchema>

export const PaginatedWebhookSubscriptionsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(WebhookSubscriptionSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_webhook_subscriptions',
    additionalProperties: false,
    description: 'A paginated list of webhook subscriptions',
  },
)

export type PaginatedWebhookSubscriptions = Static<typeof PaginatedWebhookSubscriptionsSchema>

export const WorkspaceMembershipSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Object(
            {
              self: Type.Optional(
                Type.Object(
                  {
                    href: Type.Optional(Type.String({ format: 'uri' })),
                    name: Type.Optional(Type.String()),
                  },
                  {
                    additionalProperties: false,
                    description: 'A link to a resource related to this object.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        user: Type.Optional(AccountSchema),
        workspace: Type.Optional(WorkspaceSchema),
      },
      {
        description: 'A Bitbucket workspace membership.\n            Links a user to a workspace.',
      },
    ),
  ],
  { ref: 'workspace_membership' },
)

export type WorkspaceMembership = Static<typeof WorkspaceMembershipSchema>

export const PaginatedWorkspaceMembershipsSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(
      Type.Array(WorkspaceMembershipSchema, { minItems: 0, uniqueItems: true }),
    ),
  },
  {
    ref: 'paginated_workspace_memberships',
    additionalProperties: false,
    description: 'A paginated list of workspace memberships.',
  },
)

export type PaginatedWorkspaceMemberships = Static<typeof PaginatedWorkspaceMembershipsSchema>

export const PaginatedWorkspacesSchema = Type.Object(
  {
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to the next page if it exists. The last page of a collection does not have this value. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Page number of the current results. This is an optional element that is not provided in all responses.',
      }),
    ),
    pagelen: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'Current number of objects on the existing page. The default value is 10 with 100 being the maximum allowed value. Individual APIs may enforce different values.',
      }),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'Link to previous page if it exists. A collections first page does not have this value. This is an optional element that is not provided in all responses. Some result sets strictly support forward navigation and never provide previous links. Clients must anticipate that backwards navigation is not always available. Use this link to navigate the result set and refrain from constructing your own URLs.',
      }),
    ),
    size: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Total number of objects in the response. This is an optional element that is not provided in all responses, as it can be expensive to compute.',
      }),
    ),
    values: Type.Optional(Type.Array(WorkspaceSchema, { minItems: 0, uniqueItems: true })),
  },
  {
    ref: 'paginated_workspaces',
    additionalProperties: false,
    description: 'A paginated list of workspaces.',
  },
)

export type PaginatedWorkspaces = Static<typeof PaginatedWorkspacesSchema>

export const PipelineBuildNumberSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        next: Type.Optional(
          Type.Integer({ description: 'The next number that will be used as build number.' }),
        ),
      },
      { description: 'A Pipelines build number.' },
    ),
  ],
  { ref: 'pipeline_build_number' },
)

export type PipelineBuildNumber = Static<typeof PipelineBuildNumberSchema>

export const PipelineCacheContentUriSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({ format: 'uri', description: 'The uri for pipeline cache content.' }),
    ),
  },
  {
    ref: 'pipeline_cache_content_uri',
    description: 'A representation of the location of pipeline cache content.',
  },
)

export type PipelineCacheContentUri = Static<typeof PipelineCacheContentUriSchema>

export const PipelineCommitTargetSchema = Type.Intersect(
  [
    PipelineTargetSchema,
    Type.Object(
      { commit: Type.Optional(CommitSchema), selector: Type.Optional(PipelineSelectorSchema) },
      { description: 'A Bitbucket Pipelines commit target.' },
    ),
  ],
  { ref: 'pipeline_commit_target' },
)

export type PipelineCommitTarget = Static<typeof PipelineCommitTargetSchema>

export const PipelineErrorSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        key: Type.Optional(Type.String({ description: 'The error key.' })),
        message: Type.Optional(Type.String({ description: 'The error message.' })),
      },
      { description: 'An error causing a pipeline failure.' },
    ),
  ],
  { ref: 'pipeline_error' },
)

export type PipelineError = Static<typeof PipelineErrorSchema>

export const PipelineRefTargetSchema = Type.Intersect(
  [
    PipelineTargetSchema,
    Type.Object(
      {
        commit: Type.Optional(CommitSchema),
        ref_name: Type.Optional(Type.String({ description: 'The name of the reference.' })),
        ref_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('branch'),
              Type.Literal('tag'),
              Type.Literal('named_branch'),
              Type.Literal('bookmark'),
            ],
            { description: 'The type of reference (branch/tag).' },
          ),
        ),
        selector: Type.Optional(PipelineSelectorSchema),
      },
      { description: 'A Bitbucket Pipelines reference target.' },
    ),
  ],
  { ref: 'pipeline_ref_target' },
)

export type PipelineRefTarget = Static<typeof PipelineRefTargetSchema>

export const PipelineScheduleExecutionErroredSchema = Type.Intersect(
  [
    PipelineScheduleExecutionSchema,
    Type.Object(
      { error: Type.Optional(PipelineErrorSchema) },
      { description: 'A Pipelines schedule execution that failed to be executed.' },
    ),
  ],
  { ref: 'pipeline_schedule_execution_errored' },
)

export type PipelineScheduleExecutionErrored = Static<typeof PipelineScheduleExecutionErroredSchema>

export const PipelineScheduleExecutionExecutedSchema = Type.Intersect(
  [
    PipelineScheduleExecutionSchema,
    Type.Object(
      { pipeline: Type.Optional(PipelineSchema) },
      { description: 'A Pipelines executed schedule execution.' },
    ),
  ],
  { ref: 'pipeline_schedule_execution_executed' },
)

export type PipelineScheduleExecutionExecuted = Static<
  typeof PipelineScheduleExecutionExecutedSchema
>

export const PipelineSshKeyPairSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        private_key: Type.Optional(
          Type.String({
            description:
              'The SSH private key. This value will be empty when retrieving the SSH key pair.',
          }),
        ),
        public_key: Type.Optional(Type.String({ description: 'The SSH public key.' })),
      },
      { description: 'A Pipelines SSH key pair.' },
    ),
  ],
  { ref: 'pipeline_ssh_key_pair' },
)

export type PipelineSshKeyPair = Static<typeof PipelineSshKeyPairSchema>

export const PipelineStateCompletedResultSchema = Type.Intersect(
  [ObjectSchema, Type.Object({}, { description: 'A result of a completed pipeline state.' })],
  { ref: 'pipeline_state_completed_result' },
)

export type PipelineStateCompletedResult = Static<typeof PipelineStateCompletedResultSchema>

export const PipelineStateCompletedSchema = Type.Intersect(
  [
    PipelineStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('COMPLETED', { description: 'The name of pipeline state (COMPLETED).' }),
        ),
        result: Type.Optional(PipelineStateCompletedResultSchema),
      },
      { description: 'A Bitbucket Pipelines COMPLETED pipeline state.' },
    ),
  ],
  { ref: 'pipeline_state_completed' },
)

export type PipelineStateCompleted = Static<typeof PipelineStateCompletedSchema>

export const PipelineStateCompletedErrorSchema = Type.Intersect(
  [
    PipelineStateCompletedResultSchema,
    Type.Object(
      {
        error: Type.Optional(PipelineErrorSchema),
        name: Type.Optional(
          Type.Literal('ERROR', { description: 'The name of the result (ERROR)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines ERROR pipeline result.' },
    ),
  ],
  { ref: 'pipeline_state_completed_error' },
)

export type PipelineStateCompletedError = Static<typeof PipelineStateCompletedErrorSchema>

export const PipelineStateCompletedExpiredSchema = Type.Intersect(
  [
    PipelineStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('EXPIRED', { description: 'The name of the stopped result (EXPIRED).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines EXPIRED pipeline result.' },
    ),
  ],
  { ref: 'pipeline_state_completed_expired' },
)

export type PipelineStateCompletedExpired = Static<typeof PipelineStateCompletedExpiredSchema>

export const PipelineStateCompletedFailedSchema = Type.Intersect(
  [
    PipelineStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('FAILED', { description: 'The name of the failed result (FAILED).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines FAILED pipeline result.' },
    ),
  ],
  { ref: 'pipeline_state_completed_failed' },
)

export type PipelineStateCompletedFailed = Static<typeof PipelineStateCompletedFailedSchema>

export const PipelineStateCompletedStoppedSchema = Type.Intersect(
  [
    PipelineStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('STOPPED', { description: 'The name of the stopped result (STOPPED).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines STOPPED pipeline result.' },
    ),
  ],
  { ref: 'pipeline_state_completed_stopped' },
)

export type PipelineStateCompletedStopped = Static<typeof PipelineStateCompletedStoppedSchema>

export const PipelineStateCompletedSuccessfulSchema = Type.Intersect(
  [
    PipelineStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('SUCCESSFUL', {
            description: 'The name of the successful result (SUCCESSFUL).',
          }),
        ),
      },
      { description: 'A Bitbucket Pipelines SUCCESSFUL pipeline result.' },
    ),
  ],
  { ref: 'pipeline_state_completed_successful' },
)

export type PipelineStateCompletedSuccessful = Static<typeof PipelineStateCompletedSuccessfulSchema>

export const PipelineStateInProgressStageSchema = Type.Intersect(
  [ObjectSchema, Type.Object({}, { description: 'A result of an in progress pipeline state.' })],
  { ref: 'pipeline_state_in_progress_stage' },
)

export type PipelineStateInProgressStage = Static<typeof PipelineStateInProgressStageSchema>

export const PipelineStateInProgressSchema = Type.Intersect(
  [
    PipelineStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('IN_PROGRESS', { description: 'The name of pipeline state (IN_PROGRESS).' }),
        ),
        stage: Type.Optional(PipelineStateInProgressStageSchema),
      },
      { description: 'A Bitbucket Pipelines IN_PROGRESS pipeline state.' },
    ),
  ],
  { ref: 'pipeline_state_in_progress' },
)

export type PipelineStateInProgress = Static<typeof PipelineStateInProgressSchema>

export const PipelineStateInProgressPausedSchema = Type.Intersect(
  [
    PipelineStateInProgressStageSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('PAUSED', { description: 'The name of the stage (PAUSED)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines PAUSED stage of a pipeline that is in progress.' },
    ),
  ],
  { ref: 'pipeline_state_in_progress_paused' },
)

export type PipelineStateInProgressPaused = Static<typeof PipelineStateInProgressPausedSchema>

export const PipelineStateInProgressRunningSchema = Type.Intersect(
  [
    PipelineStateInProgressStageSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('RUNNING', { description: 'The name of the stage (RUNNING)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines RUNNING stage of a pipeline that is in progress.' },
    ),
  ],
  { ref: 'pipeline_state_in_progress_running' },
)

export type PipelineStateInProgressRunning = Static<typeof PipelineStateInProgressRunningSchema>

export const PipelineStatePendingSchema = Type.Intersect(
  [
    PipelineStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('PENDING', { description: 'The name of pipeline state (PENDING).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines PENDING pipeline state.' },
    ),
  ],
  { ref: 'pipeline_state_pending' },
)

export type PipelineStatePending = Static<typeof PipelineStatePendingSchema>

export const PipelineStepErrorSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        key: Type.Optional(Type.String({ description: 'The error key.' })),
        message: Type.Optional(Type.String({ description: 'The error message.' })),
      },
      { description: 'An error causing a step failure.' },
    ),
  ],
  { ref: 'pipeline_step_error' },
)

export type PipelineStepError = Static<typeof PipelineStepErrorSchema>

export const PipelineStepStateCompletedResultSchema = Type.Intersect(
  [ObjectSchema, Type.Object({}, { description: 'A result of a completed pipeline step state.' })],
  { ref: 'pipeline_step_state_completed_result' },
)

export type PipelineStepStateCompletedResult = Static<typeof PipelineStepStateCompletedResultSchema>

export const PipelineStepStateCompletedSchema = Type.Intersect(
  [
    PipelineStepStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('COMPLETED', {
            description: 'The name of pipeline step state (COMPLETED).',
          }),
        ),
        result: Type.Optional(PipelineStepStateCompletedResultSchema),
      },
      { description: 'A Bitbucket Pipelines COMPLETED pipeline step state.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed' },
)

export type PipelineStepStateCompleted = Static<typeof PipelineStepStateCompletedSchema>

export const PipelineStepStateCompletedErrorSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        error: Type.Optional(PipelineStepErrorSchema),
        name: Type.Optional(
          Type.Literal('ERROR', { description: 'The name of the result (ERROR)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines ERROR pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_error' },
)

export type PipelineStepStateCompletedError = Static<typeof PipelineStepStateCompletedErrorSchema>

export const PipelineStepStateCompletedExpiredSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('EXPIRED', { description: 'The name of the result (EXPIRED)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines EXPIRED pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_expired' },
)

export type PipelineStepStateCompletedExpired = Static<
  typeof PipelineStepStateCompletedExpiredSchema
>

export const PipelineStepStateCompletedFailedSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('FAILED', { description: 'The name of the result (FAILED)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines FAILED pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_failed' },
)

export type PipelineStepStateCompletedFailed = Static<typeof PipelineStepStateCompletedFailedSchema>

export const PipelineStepStateCompletedNotRunSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('NOT_RUN', { description: 'The name of the result (NOT_RUN)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines NOT_RUN pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_not_run' },
)

export type PipelineStepStateCompletedNotRun = Static<typeof PipelineStepStateCompletedNotRunSchema>

export const PipelineStepStateCompletedStoppedSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('STOPPED', { description: 'The name of the result (STOPPED)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines STOPPED pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_stopped' },
)

export type PipelineStepStateCompletedStopped = Static<
  typeof PipelineStepStateCompletedStoppedSchema
>

export const PipelineStepStateCompletedSuccessfulSchema = Type.Intersect(
  [
    PipelineStepStateCompletedResultSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('SUCCESSFUL', { description: 'The name of the result (SUCCESSFUL)' }),
        ),
      },
      { description: 'A Bitbucket Pipelines SUCCESSFUL pipeline step result.' },
    ),
  ],
  { ref: 'pipeline_step_state_completed_successful' },
)

export type PipelineStepStateCompletedSuccessful = Static<
  typeof PipelineStepStateCompletedSuccessfulSchema
>

export const PipelineStepStateInProgressSchema = Type.Intersect(
  [
    PipelineStepStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('IN_PROGRESS', {
            description: 'The name of pipeline step state (IN_PROGRESS).',
          }),
        ),
      },
      { description: 'A Bitbucket Pipelines IN_PROGRESS pipeline step state.' },
    ),
  ],
  { ref: 'pipeline_step_state_in_progress' },
)

export type PipelineStepStateInProgress = Static<typeof PipelineStepStateInProgressSchema>

export const PipelineStepStatePendingSchema = Type.Intersect(
  [
    PipelineStepStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('PENDING', { description: 'The name of pipeline step state (PENDING).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines PENDING pipeline step state.' },
    ),
  ],
  { ref: 'pipeline_step_state_pending' },
)

export type PipelineStepStatePending = Static<typeof PipelineStepStatePendingSchema>

export const PipelineStepStateReadySchema = Type.Intersect(
  [
    PipelineStepStateSchema,
    Type.Object(
      {
        name: Type.Optional(
          Type.Literal('READY', { description: 'The name of pipeline step state (READY).' }),
        ),
      },
      { description: 'A Bitbucket Pipelines READY pipeline step state.' },
    ),
  ],
  { ref: 'pipeline_step_state_ready' },
)

export type PipelineStepStateReady = Static<typeof PipelineStepStateReadySchema>

export const PipelineTriggerManualSchema = Type.Intersect(
  [
    PipelineTriggerSchema,
    Type.Object({}, { description: 'A Bitbucket Pipelines MANUAL trigger.' }),
  ],
  { ref: 'pipeline_trigger_manual' },
)

export type PipelineTriggerManual = Static<typeof PipelineTriggerManualSchema>

export const PipelineTriggerPushSchema = Type.Intersect(
  [PipelineTriggerSchema, Type.Object({}, { description: 'A Bitbucket Pipelines PUSH trigger.' })],
  { ref: 'pipeline_trigger_push' },
)

export type PipelineTriggerPush = Static<typeof PipelineTriggerPushSchema>

export const PipelinesConfigSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        enabled: Type.Optional(
          Type.Boolean({ description: 'Whether Pipelines is enabled for the repository.' }),
        ),
        repository: Type.Optional(RepositorySchema),
      },
      { description: 'The Pipelines configuration for a repository.' },
    ),
  ],
  { ref: 'pipelines_config' },
)

export type PipelinesConfig = Static<typeof PipelinesConfigSchema>

export const PipelinesDdevPipelineStepSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Any({
      description:
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    }),
  ],
  { ref: 'pipelines_ddev_pipeline_step' },
)

export type PipelinesDdevPipelineStep = Static<typeof PipelinesDdevPipelineStepSchema>

export const PipelinesStgWestPipelineStepSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Any({
      description:
        'A step of a Bitbucket pipeline. This represents the actual result of the step execution.',
    }),
  ],
  { ref: 'pipelines_stg_west_pipeline_step' },
)

export type PipelinesStgWestPipelineStep = Static<typeof PipelinesStgWestPipelineStepSchema>

export const ProjectBranchingModelSchema = Type.Intersect(
  [
    ObjectSchema,
    Type.Object(
      {
        branch_types: Type.Optional(
          Type.Array(
            Type.Object(
              {
                kind: Type.Union(
                  [
                    Type.Literal('feature'),
                    Type.Literal('bugfix'),
                    Type.Literal('release'),
                    Type.Literal('hotfix'),
                  ],
                  { description: 'The kind of branch.' },
                ),
                prefix: Type.String({
                  description:
                    'The prefix for this branch type. A branch with this prefix will be classified as per `kind`. The prefix must be a valid prefix for a branch and must always exist. It cannot be blank, empty or `null`.',
                }),
              },
              { additionalProperties: false },
            ),
            {
              minItems: 0,
              maxItems: 4,
              uniqueItems: true,
              description: 'The active branch types.',
            },
          ),
        ),
        development: Type.Optional(
          Type.Object(
            {
              name: Type.String({
                description:
                  'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
        production: Type.Optional(
          Type.Object(
            {
              name: Type.String({
                description:
                  'Name of the target branch. If inherited by a repository, it will default to the main branch if the specified branch does not exist.',
              }),
              use_mainbranch: Type.Boolean({
                description:
                  'Indicates if the setting points at an explicit branch (`false`) or tracks the main branch (`true`).',
              }),
            },
            { additionalProperties: false },
          ),
        ),
      },
      { description: "A project's branching model" },
    ),
  ],
  { ref: 'project_branching_model' },
)

export type ProjectBranchingModel = Static<typeof ProjectBranchingModelSchema>

export const PullrequestMergeParametersSchema = Type.Object(
  {
    close_source_branch: Type.Optional(
      Type.Boolean({
        description:
          'Whether the source branch should be deleted. If this is not provided, we fallback to the value used when the pull request was created, which defaults to False',
      }),
    ),
    merge_strategy: Type.Optional(
      Type.Union(
        [Type.Literal('merge_commit'), Type.Literal('squash'), Type.Literal('fast_forward')],
        {
          description: 'The merge strategy that will be used to merge the pull request.',
          default: 'merge_commit',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({ description: 'The commit message that will be used on the resulting commit.' }),
    ),
    type: Type.String(),
  },
  {
    ref: 'pullrequest_merge_parameters',
    description: 'The metadata that describes a pull request merge.',
  },
)

export type PullrequestMergeParameters = Static<typeof PullrequestMergeParametersSchema>

export const RepositoryInheritanceStateSchema = Type.Object(
  { override_settings: Type.Optional(Type.Object({})), type: Type.String() },
  {
    ref: 'repository_inheritance_state',
    description: "A json object representing the repository's inheritance state values",
  },
)

export type RepositoryInheritanceState = Static<typeof RepositoryInheritanceStateSchema>

export const SearchSegmentSchema = Type.Object(
  {
    match: Type.Optional(Type.Boolean({ readOnly: true })),
    text: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'search_segment' },
)

export type SearchSegment = Static<typeof SearchSegmentSchema>

export const SearchLineSchema = Type.Object(
  {
    line: Type.Optional(Type.Integer({ readOnly: true })),
    segments: Type.Optional(Type.Array(SearchSegmentSchema, { readOnly: true })),
  },
  { ref: 'search_line' },
)

export type SearchLine = Static<typeof SearchLineSchema>

export const SearchContentMatchSchema = Type.Object(
  { lines: Type.Optional(Type.Array(SearchLineSchema, { readOnly: true })) },
  { ref: 'search_content_match' },
)

export type SearchContentMatch = Static<typeof SearchContentMatchSchema>

export const SearchCodeSearchResultSchema = Type.Object(
  {
    content_match_count: Type.Optional(Type.Integer({ readOnly: true })),
    content_matches: Type.Optional(Type.Array(SearchContentMatchSchema, { readOnly: true })),
    file: Type.Optional(CommitFileSchema),
    path_matches: Type.Optional(Type.Array(SearchSegmentSchema, { readOnly: true })),
    type: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'search_code_search_result' },
)

export type SearchCodeSearchResult = Static<typeof SearchCodeSearchResultSchema>

export const SearchResultPageSchema = Type.Object(
  {
    next: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    page: Type.Optional(Type.Integer({ readOnly: true })),
    pagelen: Type.Optional(Type.Integer({ readOnly: true })),
    previous: Type.Optional(Type.String({ format: 'uri', readOnly: true })),
    query_substituted: Type.Optional(Type.Boolean({ readOnly: true })),
    size: Type.Optional(Type.Integer({ readOnly: true })),
    values: Type.Optional(Type.Array(SearchCodeSearchResultSchema, { readOnly: true })),
  },
  { ref: 'search_result_page' },
)

export type SearchResultPage = Static<typeof SearchResultPageSchema>

export const StgWestReportSchema = Type.Intersect(
  [ObjectSchema, Type.Any({ description: 'A report for a commit.' })],
  { ref: 'stg_west_report' },
)

export type StgWestReport = Static<typeof StgWestReportSchema>

export const SubjectTypesSchema = Type.Object(
  {
    repository: Type.Optional(
      Type.Object(
        {
          events: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(Type.String({ format: 'uri' })),
                name: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
                description: 'A link to a resource related to this object.',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    workspace: Type.Optional(
      Type.Object(
        {
          events: Type.Optional(
            Type.Object(
              {
                href: Type.Optional(Type.String({ format: 'uri' })),
                name: Type.Optional(Type.String()),
              },
              {
                additionalProperties: false,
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
    ref: 'subject_types',
    additionalProperties: false,
    description: 'The mapping of resource/subject types pointing to their individual event types.',
  },
)

export type SubjectTypes = Static<typeof SubjectTypesSchema>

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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ApplicationPropertySchema)) },
  },
  description: 'The application property to create or update.',
  required: true,
}
export const PipelineVariableRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PipelineVariableSchema)) } },
  description: 'The updated variable.',
  required: true,
}
export const PipelineVariable2RequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(PipelineVariableSchema)) } },
  description: 'The variable to create.',
}
export const ProjectRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
  required: true,
}
export const SnippetRequestBody = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(SnippetSchema)) } },
  description: 'The new snippet object.',
  required: true,
}
